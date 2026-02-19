export type AIClassification = {
  category: string;
  urgency: 'LOW' | 'MEDIUM' | 'HIGH' | 'EMERGENCY';
  suggestedAction: string;
  troubleshootingSteps: string;
};

export class AITriageService {
  async classifyMaintenance(description: string): Promise<AIClassification> {
    if (!description?.trim()) {
      return {
        category: 'general',
        urgency: 'LOW',
        suggestedAction: 'Request additional details from tenant.',
        troubleshootingSteps: 'Ask tenant to describe issue with photos and videos.',
      };
    }

    // Replace this fallback with OpenAI API call + structured output parser.
    return {
      category: 'plumbing',
      urgency: /flood|leak|burst/i.test(description) ? 'EMERGENCY' : 'MEDIUM',
      suggestedAction: 'Dispatch licensed technician and notify property manager.',
      troubleshootingSteps: 'Turn off local water valve if safe and document the damage.',
    };
  }
}
