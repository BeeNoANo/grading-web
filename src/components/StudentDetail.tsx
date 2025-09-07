import { useParams, Link } from 'react-router-dom';
import { useGrading } from './GradingContext';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';
import { ChevronDown, ArrowLeft, RefreshCw } from 'lucide-react';
import { useState } from 'react';

export function StudentDetail() {
  const { id } = useParams<{ id: string }>();
  const { students, regradeStudent } = useGrading();
  const [expandedProblems, setExpandedProblems] = useState<Set<string>>(new Set());

  const student = students.find(s => s.id === id);

  if (!student) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button asChild variant="outline" size="sm">
            <Link to="/dashboard">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Quay lại Dashboard
            </Link>
          </Button>
        </div>
        <div className="text-center py-8">
          <p className="text-muted-foreground">Không tìm thấy học sinh</p>
        </div>
      </div>
    );
  }

  const toggleProblem = (problemId: string) => {
    const newExpanded = new Set(expandedProblems);
    if (newExpanded.has(problemId)) {
      newExpanded.delete(problemId);
    } else {
      newExpanded.add(problemId);
    }
    setExpandedProblems(newExpanded);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Accepted':
        return <Badge variant="default" className="bg-green-500">✅ Accepted</Badge>;
      case 'Partial':
        return <Badge variant="secondary" className="bg-yellow-500">⚠️ Partial</Badge>;
      case 'Wrong Answer':
        return <Badge variant="destructive">❌ Wrong Answer</Badge>;
      case 'Runtime Error':
        return <Badge variant="destructive">⚠️ Runtime Error</Badge>;
      case 'Compile Error':
        return <Badge variant="destructive">🚫 Compile Error</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getTestCaseIcon = (status: string) => {
    switch (status) {
      case 'Accepted':
        return '✅';
      case 'Wrong Answer':
        return '❌';
      case 'Runtime Error':
        return '⚠️';
      case 'Time Limit':
        return '⏰';
      default:
        return '❓';
    }
  };

  const handleRegrade = () => {
    regradeStudent(student.id);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button asChild variant="outline" size="sm">
            <Link to="/dashboard">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Quay lại Dashboard
            </Link>
          </Button>
          <div>
            <h1>{student.name}</h1>
            <p className="text-muted-foreground">
              Tổng điểm: {student.totalScore}/{student.maxScore} 
              ({Math.round((student.totalScore / student.maxScore) * 100)}%)
            </p>
          </div>
        </div>
        <Button onClick={handleRegrade} variant="outline">
          <RefreshCw className="h-4 w-4 mr-2" />
          Regrade
        </Button>
      </div>

      {student.problems.length === 0 ? (
        <Card>
          <CardContent className="pt-6">
            <div className="text-center py-8">
              <p className="text-muted-foreground">Học sinh chưa có bài nộp nào</p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {student.problems.map((problem) => (
            <Card key={problem.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <CardTitle className="flex items-center gap-2">
                      {problem.name}
                      {getStatusBadge(problem.status)}
                    </CardTitle>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>Điểm: {problem.score}/{problem.maxScore}</span>
                      <span>Compile: {problem.compileStatus}</span>
                    </div>
                  </div>
                  <Collapsible>
                    <CollapsibleTrigger asChild>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => toggleProblem(problem.id)}
                      >
                        <ChevronDown className={`h-4 w-4 transition-transform ${
                          expandedProblems.has(problem.id) ? 'rotate-180' : ''
                        }`} />
                      </Button>
                    </CollapsibleTrigger>
                  </Collapsible>
                </div>
                {problem.compileError && (
                  <div className="mt-2 p-3 bg-destructive/10 rounded-md">
                    <p className="text-sm text-destructive">
                      Lỗi compile: {problem.compileError}
                    </p>
                  </div>
                )}
              </CardHeader>
              
              <Collapsible open={expandedProblems.has(problem.id)}>
                <CollapsibleContent>
                  <CardContent>
                    {problem.testCases.length > 0 ? (
                      <div className="space-y-3">
                        <h4 className="font-medium">Test Cases:</h4>
                        {problem.testCases.map((testCase) => (
                          <div 
                            key={testCase.id} 
                            className="border rounded-lg p-3 space-y-2"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-medium">
                                {getTestCaseIcon(testCase.status)} {testCase.name}
                              </span>
                              <Badge variant={testCase.status === 'Accepted' ? 'default' : 'destructive'}>
                                {testCase.status}
                              </Badge>
                            </div>
                            
                            {testCase.expectedOutput && (
                              <div className="text-sm">
                                <p className="text-muted-foreground">Expected output:</p>
                                <code className="block bg-muted p-2 rounded text-xs">
                                  {testCase.expectedOutput}
                                </code>
                              </div>
                            )}
                            
                            {testCase.actualOutput && (
                              <div className="text-sm">
                                <p className="text-muted-foreground">Actual output:</p>
                                <code className="block bg-muted p-2 rounded text-xs">
                                  {testCase.actualOutput}
                                </code>
                              </div>
                            )}
                            
                            {testCase.error && (
                              <div className="text-sm">
                                <p className="text-muted-foreground">Error:</p>
                                <code className="block bg-destructive/10 p-2 rounded text-xs text-destructive">
                                  {testCase.error}
                                </code>
                              </div>
                            )}
                            
                            {testCase.executionTime && (
                              <div className="text-xs text-muted-foreground">
                                Execution time: {testCase.executionTime}ms
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-muted-foreground text-sm">
                        Không có test case nào (có thể do lỗi compile)
                      </p>
                    )}
                  </CardContent>
                </CollapsibleContent>
              </Collapsible>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}