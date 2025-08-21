export interface DemoCreditData {
  score: number;
  riskCategory: 'Excellent' | 'Good' | 'Fair' | 'Poor';
  accountsOpen: number;
  onTimePayments: number;
  debtUtilization: number;
  openLoans: Array<{
    name: string;
    balance: number;
    limit: number;
    type: 'credit_card' | 'personal_loan' | 'mortgage' | 'auto_loan';
  }>;
  paymentHistory: Array<{
    month: string;
    status: 'on_time' | 'late_30' | 'late_60' | 'late_90';
  }>;
}

export const generateDemoCreditData = (): DemoCreditData => {
  const score = Math.floor(Math.random() * (850 - 300 + 1)) + 300;
  
  let riskCategory: DemoCreditData['riskCategory'];
  if (score >= 750) riskCategory = 'Excellent';
  else if (score >= 700) riskCategory = 'Good';
  else if (score >= 650) riskCategory = 'Fair';
  else riskCategory = 'Poor';

  const accountsOpen = Math.floor(Math.random() * 8) + 1;
  const onTimePayments = Math.floor(Math.random() * 20) + 80; // 80-100%
  const debtUtilization = Math.floor(Math.random() * 60) + 10; // 10-70%

  const loanTypes = ['credit_card', 'personal_loan', 'mortgage', 'auto_loan'];
  const openLoans = Array.from({ length: Math.floor(Math.random() * 4) + 1 }, () => ({
    name: `Loan ${Math.floor(Math.random() * 1000)}`,
    balance: Math.floor(Math.random() * 50000) + 1000,
    limit: Math.floor(Math.random() * 100000) + 5000,
    type: loanTypes[Math.floor(Math.random() * loanTypes.length)] as any,
  }));

  const paymentHistory = Array.from({ length: 12 }, (_, i) => {
    const month = new Date();
    month.setMonth(month.getMonth() - i);
    const statuses = ['on_time', 'late_30', 'late_60', 'late_90'];
    const weights = [0.85, 0.10, 0.03, 0.02]; // Higher weight for on_time
    const random = Math.random();
    let cumulative = 0;
    let status = 'on_time';
    for (let j = 0; j < statuses.length; j++) {
      cumulative += weights[j];
      if (random <= cumulative) {
        status = statuses[j];
        break;
      }
    }
    
    return {
      month: month.toISOString().slice(0, 7),
      status: status as any,
    };
  });

  return {
    score,
    riskCategory,
    accountsOpen,
    onTimePayments,
    debtUtilization,
    openLoans,
    paymentHistory,
  };
};

export const generateRecommendations = (creditData: DemoCreditData) => {
  const recommendations = [];

  // Utilization recommendations
  if (creditData.debtUtilization > 30) {
    recommendations.push({
      suggestionText: `Reduce your credit utilization from ${creditData.debtUtilization}% to below 30% by paying down your highest balance loans.`,
      priority: 'high' as const,
      category: 'utilization' as const,
      estimatedImpact: Math.min(50, Math.floor((creditData.debtUtilization - 30) * 2)),
    });
  }

  // Payment history recommendations
  const latePayments = creditData.paymentHistory.filter(p => p.status !== 'on_time').length;
  if (latePayments > 0) {
    recommendations.push({
      suggestionText: `You have ${latePayments} late payment(s) in the last 12 months. Ensure all future payments are made on time to improve your score.`,
      priority: 'high' as const,
      category: 'payment' as const,
      estimatedImpact: latePayments * 15,
    });
  }

  // Credit mix recommendations
  if (creditData.openLoans.length < 2) {
    recommendations.push({
      suggestionText: 'Consider diversifying your credit mix by adding a different type of credit account.',
      priority: 'medium' as const,
      category: 'credit_mix' as const,
      estimatedImpact: 10,
    });
  }

  // General recommendations
  if (creditData.score < 700) {
    recommendations.push({
      suggestionText: 'Focus on building a positive payment history and reducing outstanding balances to improve your credit score.',
      priority: 'medium' as const,
      category: 'general' as const,
      estimatedImpact: 25,
    });
  }

  return recommendations;
};
