import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Dataset from '@/models/Dataset';
import { writeFile, readFile } from 'fs/promises';
import { join } from 'path';
import { v4 as uuidv4 } from 'uuid';
import { MOCK_DATASETS } from '@/lib/mockData';

const DATA_PATH = join(process.cwd(), 'src/data/datasets.json');

async function getLocalDatasets() {
  let jsonDatasets = [];
  try {
    const data = await readFile(DATA_PATH, 'utf-8');
    jsonDatasets = JSON.parse(data);
  } catch {
    jsonDatasets = [];
  }

  // Map MOCK_DATASETS to match the shape expected (with _id)
  const formattedMock = MOCK_DATASETS.map(d => ({
    ...d,
    _id: d.id, // Ensure internal ID compatibility
  })).reverse(); // Reverse to match expected order if needed

  return [...formattedMock, ...jsonDatasets];
}

async function saveLocalDataset(dataset: any) {
  const datasets = await getLocalDatasets();
  datasets.push(dataset);
  await writeFile(DATA_PATH, JSON.stringify(datasets, null, 2));
}

export async function POST(request: NextRequest) {
  let isUsingMock = false;
  try {
    await dbConnect();
  } catch (err) {
    console.warn('Using Local JSON storage fallback');
    isUsingMock = true;
  }

  try {
    const formData = await request.formData();
    const title = formData.get('title') as string;
    const description = formData.get('description') as string;
    const category = formData.get('category') as string;
    const tags = JSON.parse(formData.get('tags') as string || '[]');
    const format = formData.get('format') as string || 'CSV';
    const source = formData.get('source') as string || 'User Uploaded';
    const sourceUrl = formData.get('sourceUrl') as string;
    const file = formData.get('file') as File | null;

    if (!title || !description) {
      return NextResponse.json({ error: 'Title and description are required' }, { status: 400 });
    }

    let fileKey = '';
    let downloadUrl = sourceUrl || '';

    if (file && file.size > 0) {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const fileName = `${uuidv4()}-${file.name.replace(/\s+/g, '_')}`;
      const path = join(process.cwd(), 'public/uploads', fileName);
      await writeFile(path, buffer);
      fileKey = fileName;
      downloadUrl = `/uploads/${fileName}`;
    }

    const datasetBody = {
      _id: uuidv4(),
      title,
      description,
      category,
      tags,
      format: format || (file ? file.type : 'External'),
      source,
      sourceUrl,
      downloadUrl,
      fileKey,
      fileSize: file ? file.size : 0,
      likes: 0,
      saves: 0,
      createdAt: new Date().toISOString()
    };

    if (isUsingMock) {
      await saveLocalDataset(datasetBody);
      return NextResponse.json({ success: true, data: datasetBody, mock: true }, { status: 201 });
    }

    const newDataset = await Dataset.create(datasetBody);
    return NextResponse.json({ success: true, data: newDataset }, { status: 201 });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Internal Server Error';
    console.error('Upload Error:', error);
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  let isUsingMock = false;
  try {
    await dbConnect();
  } catch (err) {
    isUsingMock = true;
  }

  try {
    const { searchParams } = new URL(request.url);
    const categoryQuery = searchParams.get('category');
    const searchQuery = searchParams.get('search');

    if (isUsingMock) {
      let datasets = await getLocalDatasets();
      if (categoryQuery) datasets = datasets.filter((d: any) => d.category === categoryQuery);
      if (searchQuery) {
        if (searchQuery.toLowerCase() === 'trending') {
          // Sort by likes for trending
          datasets.sort((a: any, b: any) => (b.likes || 0) - (a.likes || 0));
        } else {
          const regex = new RegExp(searchQuery, 'i');
          datasets = datasets.filter((d: any) => 
            regex.test(d.title) || regex.test(d.description) || d.tags.some((t: string) => regex.test(t))
          );
        }
      }
      return NextResponse.json({ success: true, data: datasets, mock: true });
    }

    const query: any = {};
    if (categoryQuery) query.category = categoryQuery;
    
    let sortOptions: any = { createdAt: -1 };

    if (searchQuery) {
      if (searchQuery.toLowerCase() === 'trending') {
        sortOptions = { likes: -1, saves: -1 };
      } else {
        query.$or = [
          { title: { $regex: searchQuery, $options: 'i' } },
          { description: { $regex: searchQuery, $options: 'i' } },
          { tags: { $in: [new RegExp(searchQuery, 'i')] } }
        ];
      }
    }

    const datasets = await Dataset.find(query).sort(sortOptions);
    return NextResponse.json({ success: true, data: datasets });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Internal Server Error';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
