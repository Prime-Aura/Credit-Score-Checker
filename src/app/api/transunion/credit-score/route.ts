import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { generateDemoCreditData } from '@/lib/demoData';

export async function GET(request: NextRequest) {
  try {
    // Verify user authentication
    const user = await getCurrentUser(request);
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // TODO: Replace with actual TransUnion API call
    // const transunionResponse = await fetch('https://api.transunion.com/credit-score', {
    //   method: 'GET',
    //   headers: {
    //     'Authorization': `Bearer ${process.env.TRANSUNION_API_KEY}`,
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({
    //     userId: user.userId,
    //     nid: user.nid,
    //   }),
    // });
    
    // For MVP, return demo data
    const demoData = generateDemoCreditData();
    
    return NextResponse.json({
      success: true,
      data: {
        creditScore: demoData.score,
        riskCategory: demoData.riskCategory,
        reportDate: new Date().toISOString(),
        accounts: demoData.openLoans,
        paymentHistory: demoData.paymentHistory,
        utilization: demoData.debtUtilization,
        onTimePayments: demoData.onTimePayments,
      },
      metadata: {
        source: 'TransUnion Demo API',
        version: '1.0.0',
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error('TransUnion API error:', error);
    return NextResponse.json(
      { 
        error: 'Failed to fetch credit score from TransUnion',
        details: 'This is a demo endpoint. In production, this would connect to the actual TransUnion API.'
      },
      { status: 500 }
    );
  }
}
