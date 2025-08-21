import { NextRequest, NextResponse } from 'next/server';
import { CreditReport, Recommendation } from '@/models';
import { getCurrentUser } from '@/lib/auth';
import { generateDemoCreditData, generateRecommendations } from '@/lib/demoData';
import { initializeModels } from '@/models';

export async function POST(request: NextRequest) {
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

    const formData = await request.formData();
    const file = formData.get('file') as File;
    const consentGiven = formData.get('consent') === 'true';

    if (!consentGiven) {
      return NextResponse.json(
        { error: 'Consent is required to process your credit report' },
        { status: 400 }
      );
    }

    if (!file) {
      return NextResponse.json(
        { error: 'No file uploaded' },
        { status: 400 }
      );
    }

    // Validate file type
    const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'text/csv'];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: 'Invalid file type. Please upload PDF, JPEG, PNG, or CSV files.' },
        { status: 400 }
      );
    }

    // For MVP, we'll generate demo data instead of parsing the actual file
    // In production, this would parse the uploaded file
    const demoCreditData = generateDemoCreditData();
    
    // Save file path (in production, this would be uploaded to S3 or similar)
    const fileName = `credit_report_${user.userId}_${Date.now()}.${file.type.split('/')[1]}`;
    const filePath = `/uploads/${fileName}`;

    // Create credit report record
    const creditReport = await CreditReport.create({
      userId: user.userId,
      rawFilePath: filePath,
      parsedScore: demoCreditData.score,
      parsedData: demoCreditData,
      consentGiven: true,
      consentTimestamp: new Date(),
    });

    // Generate and save recommendations
    const recommendations = generateRecommendations(demoCreditData);
    for (const rec of recommendations) {
      await Recommendation.create({
        reportId: creditReport.id,
        suggestionText: rec.suggestionText,
        priority: rec.priority,
        category: rec.category,
        estimatedImpact: rec.estimatedImpact,
      });
    }

    return NextResponse.json({
      message: 'Credit report uploaded and processed successfully',
      reportId: creditReport.id,
      creditData: demoCreditData,
      recommendations,
    });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
