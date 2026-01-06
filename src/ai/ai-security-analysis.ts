// This file contains the Genkit flow for AI-powered security analysis of the voting system.

'use server';

/**
 * @fileOverview An AI-powered security analysis tool for the voting system.
 *
 * - analyzeSystemSecurity - A function that performs security analysis and generates a report.
 * - SecurityAnalysisInput - The input type for the analyzeSystemSecurity function.
 * - SecurityAnalysisOutput - The return type for the analyzeSystemSecurity function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SecurityAnalysisInputSchema = z.object({
  systemDescription: z
    .string()
    .describe('A detailed description of the voting system architecture, including software and hardware components.'),
  attackSurfaceDescription: z
    .string()
    .describe('Description of potential attack vectors and vulnerabilities in the system.'),
  securityMeasuresDescription: z
    .string()
    .describe('Description of existing security measures implemented in the voting system.'),
});

export type SecurityAnalysisInput = z.infer<typeof SecurityAnalysisInputSchema>;

const SecurityAnalysisOutputSchema = z.object({
  report: z
    .string()
    .describe('A formal security analysis report detailing identified vulnerabilities and recommended remediation steps.'),
});

export type SecurityAnalysisOutput = z.infer<typeof SecurityAnalysisOutputSchema>;

export async function analyzeSystemSecurity(input: SecurityAnalysisInput): Promise<SecurityAnalysisOutput> {
  return securityAnalysisFlow(input);
}

const securityAnalysisPrompt = ai.definePrompt({
  name: 'securityAnalysisPrompt',
  input: {schema: SecurityAnalysisInputSchema},
  output: {schema: SecurityAnalysisOutputSchema},
  prompt: `You are a cybersecurity expert tasked with analyzing the security of an online voting system.

  Based on the provided system description, attack surface description, and existing security measures, conduct a thorough security analysis.

  Your goal is to identify potential vulnerabilities and weaknesses in the system that could be exploited by malicious actors.

  System Description: {{{systemDescription}}}
  Attack Surface Description: {{{attackSurfaceDescription}}}
  Security Measures Description: {{{securityMeasuresDescription}}}

  Generate a formal security analysis report that includes the following sections:
  - Executive Summary: A brief overview of the system and the analysis results.
  - Vulnerability Assessment: A detailed description of identified vulnerabilities, including their potential impact and likelihood of exploitation.
  - Recommended Remediation Steps: Specific and actionable steps to address the identified vulnerabilities and improve the overall security posture of the system.
  - Conclusion: A summary of the key findings and recommendations.
  `,
});

const securityAnalysisFlow = ai.defineFlow(
  {
    name: 'securityAnalysisFlow',
    inputSchema: SecurityAnalysisInputSchema,
    outputSchema: SecurityAnalysisOutputSchema,
  },
  async input => {
    const {output} = await securityAnalysisPrompt(input);
    return output!;
  }
);
