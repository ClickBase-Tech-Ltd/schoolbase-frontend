import { NextRequest, NextResponse } from 'next/server';
import { buildApiUrl } from '@/lib/api-client';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ assessmentId: string; pupilId: string }> }
) {
  try {
    const { assessmentId, pupilId } = await params;
    // Get x-school-id from request headers
    const schoolId = request.headers.get('x-school-id');
    
    const response = await fetch(
      buildApiUrl(`/pdf-reports/${assessmentId}/${pupilId}`),
      {
        method: 'GET',
        credentials: 'include',
        headers: {
          // Forward x-school-id header
          ...(schoolId && {
            'x-school-id': schoolId,
          }),
          // Forward cookies from the request
          ...(request.headers.get('cookie') && {
            cookie: request.headers.get('cookie') || '',
          }),
        },
      }
    );

    if (!response.ok) {
      const errorPayload = await response.json().catch(() => null);
      return NextResponse.json(
        {
          error: errorPayload?.error || `Backend returned ${response.status}`,
          code: errorPayload?.code,
          reason: errorPayload?.reason,
          school: errorPayload?.school,
          message: errorPayload?.message,
          restricted: errorPayload?.restricted,
        },
        { status: response.status }
      );
    }

    // Return PDF blob
    const blob = await response.blob();
    return new NextResponse(blob, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': response.headers.get('content-disposition') || `attachment; filename="report-${assessmentId}-${pupilId}.pdf"`,
      },
    });
  } catch (error) {
    console.error('Error downloading PDF:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to download PDF' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const response = await fetch(buildApiUrl('/results/check/pdf'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const errorPayload = await response.json().catch(() => ({}));
      return NextResponse.json(
        {
          error: errorPayload?.error || `Backend returned ${response.status}`,
          code: errorPayload?.code,
          reason: errorPayload?.reason,
          school: errorPayload?.school,
          message: errorPayload?.message,
          restricted: errorPayload?.restricted,
        },
        { status: response.status },
      );
    }

    return new NextResponse(await response.arrayBuffer(), {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': response.headers.get('content-disposition') || 'attachment; filename="report-card.pdf"',
      },
    });
  } catch (error) {
    console.error('Error downloading public report card PDF:', error);
    return NextResponse.json({ error: 'Failed to download PDF' }, { status: 500 });
  }
}
