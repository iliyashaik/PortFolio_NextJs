import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

type VisitorInfo = {
  country: string;
  region: string;
};

const getHeaderValue = (request: NextRequest, headerName: string) => {
  const value = request.headers.get(headerName);

  if (!value) {
    return 'unknown';
  }

  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
};

export const GET = async (request: NextRequest) => {
  const visitorInfo: VisitorInfo = {
    country: getHeaderValue(request, 'x-vercel-ip-country'),
    region: getHeaderValue(request, 'x-vercel-ip-country-region'),
  };

  return NextResponse.json(visitorInfo, {
    headers: {
      'Cache-Control': 'no-store',
    },
  });
};
