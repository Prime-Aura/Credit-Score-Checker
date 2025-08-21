import { NextRequest, NextResponse } from 'next/server';
import { CreditReport, Recommendation } from '@/models';
import { getCurrentUser } from '@/lib/auth';
import { initializeModels } from '@/models';

export async function GET(request: NextRequest) {
  try {
    await initializeModels();
    
    // Verify user authentication
    const user = await getCurrentUser(request);
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Get user's latest credit report
    const latestReport = await CreditReport.findOne({
      where: { userId: user.userId },
      order: [['createdAt', 'DESC']],
      include: [
        {
          model: Recommendation,
          as: 'Recommendations',
          order: [['priority', 'DESC'], ['estimatedImpact', 'DESC']],
        },
      ],
    });

    if (!latestReport) {
      return NextResponse.json({
        hasReport: false,
        message: 'No credit report found. Please upload your credit report to get started.',
      });
    }

    return NextResponse.json({
      hasReport: true,
      report: {
        id: latestReport.id,
        score: latestReport.parsedScore,
        data: latestReport.parsedData,
        consentGiven: latestReport.consentGiven,
        consentTimestamp: latestReport.consentTimestamp,
        createdAt: latestReport.createdAt,
        recommendations: latestReport.Recommendations || [],
      },
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
