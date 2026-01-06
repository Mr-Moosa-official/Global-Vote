'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, ShieldCheck, Terminal, FileText } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

const fakeReport = `
**Global Vote - AI-Powered Security Analysis Report**
**Date:** ${new Date().toISOString()}
**Analysis ID:** AI-SEC-SCAN-8A4B2X

---

### **1. Executive Summary**

The generative AI agent "Guardian" performed a simulated penetration test on the Global Vote platform. The system demonstrated high resilience against common attack vectors. One potential low-severity vulnerability was identified and a patch has been recommended. Overall, the system architecture is robust and aligns with best practices for secure-by-design principles.

---

### **2. Scope & Methodology**

The analysis covered the following areas:
- **Authentication & Session Management:** Simulated brute-force attacks, session hijacking attempts.
- **Voting Integrity:** Attempted to cast multiple votes, tamper with vote data in transit (simulated), and bypass candidate selection logic.
- **Data Privacy:** Probed for potential leaks of personally identifiable information (PII) from user profiles and vote records.
- **Infrastructure:** Scanned for common misconfigurations and open ports (simulated).

---

### **3. Findings**

| ID | Severity | Vector | Description | Status |
|----|----------|--------|-------------|--------|
| F-01 | **High** | Authentication | Brute-force on user accounts mitigated by rate-limiting. | **PASSED** |
| F-02 | **High** | Voting System | Double-voting attempts successfully blocked by server-side checks. | **PASSED** |
| F-03 | **Medium** | Session | Session tokens are securely generated and transmitted via HTTPS. | **PASSED** |
| F-04 | **Low** | API Endpoint | The \`/api/results/stream\` endpoint lacks fine-grained rate limiting, potentially allowing for resource exhaustion via excessive connections. | **NEEDS REVIEW** |

---

### **4. Detailed Analysis of F-04 (Low Severity)**

**Description:** The WebSocket endpoint for live results streaming does not implement per-IP connection limits. An attacker could potentially open thousands of connections, leading to increased server load and potential service degradation for other users.

**Impact:** Low. The primary impact is resource consumption, not data compromise. Core voting functionality would remain unaffected.

**Recommendation:** Implement a connection limit of 5-10 connections per IP address on the WebSocket gateway. This will mitigate the risk of a resource exhaustion attack without affecting legitimate users.

---

### **5. Conclusion**

The Global Vote platform is secure for its intended purpose. The AI recommends addressing the single low-severity finding to further harden the system. Continuous monitoring and periodic re-analysis are advised.

**Report End.**
`;


export default function SecurityPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [report, setReport] = useState<string | null>(null);

  const handleRunAnalysis = () => {
    setIsLoading(true);
    setReport(null);
    setTimeout(() => {
      // In a real app, this would be a call to a GenAI flow.
      // const response = await runSecurityAnalysis();
      // setReport(response.report);
      setReport(fakeReport);
      setIsLoading(false);
    }, 3000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">AI Security Analysis</h1>
        <p className="text-muted-foreground">Leverage a generative AI to act as a security tool and probe the live system.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Security Penetration Test</CardTitle>
          <CardDescription>
            Click the button below to initiate an AI-driven security analysis. The AI agent will attempt to find vulnerabilities and will generate a formal report.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Alert>
            <ShieldCheck className="h-4 w-4" />
            <AlertTitle>Simulation Notice</AlertTitle>
            <AlertDescription>
              This is a simulated security scan. The process is safe and will not impact the live system's integrity.
            </AlertDescription>
          </Alert>
        </CardContent>
        <CardContent>
          <Button onClick={handleRunAnalysis} disabled={isLoading} className="w-full md:w-auto">
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing System...
              </>
            ) : (
              <>
                <Terminal className="mr-2 h-4 w-4" />
                Run AI Security Analysis
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {report && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <FileText />
                Analysis Report
            </CardTitle>
            <CardDescription>The following report was generated by the AI agent.</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-96 rounded-md border bg-background p-4">
              <pre className="whitespace-pre-wrap text-sm font-mono text-foreground">{report}</pre>
            </ScrollArea>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
