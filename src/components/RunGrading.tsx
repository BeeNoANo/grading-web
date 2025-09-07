import { Link } from 'react-router-dom';
import { useGrading } from './GradingContext';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { ScrollArea } from './ui/scroll-area';
import { Badge } from './ui/badge';
import { Play, Square, RotateCcw, ExternalLink } from 'lucide-react';

export function RunGrading() {
  const { 
    students, 
    problems, 
    gradingStatus, 
    gradingProgress, 
    gradingLogs, 
    startGrading, 
    stopGrading 
  } = useGrading();

  const totalTestCases = students.length * problems.length;
  const completedStudents = students.filter(s => s.status === 'Graded').length;
  const errorStudents = students.filter(s => s.status === 'Error').length;

  const handleStartGrading = () => {
    startGrading();
  };

  const handleStopGrading = () => {
    stopGrading();
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'running':
        return '🔄';
      case 'completed':
        return '✅';
      default:
        return '⏸️';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1>Run Grading</h1>
        <p className="text-muted-foreground">
          Chạy song song chấm điểm cho tất cả học sinh
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Trạng thái</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <span className="text-2xl">{getStatusIcon(gradingStatus)}</span>
              <Badge variant={gradingStatus === 'running' ? 'default' : 'secondary'}>
                {gradingStatus === 'running' ? 'Đang chạy' : 
                 gradingStatus === 'completed' ? 'Hoàn tất' : 'Chờ'}
              </Badge>
            </div>
            {gradingStatus === 'running' && (
              <div className="mt-3 space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Tiến độ</span>
                  <span>{Math.round(gradingProgress)}%</span>
                </div>
                <Progress value={gradingProgress} />
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Học sinh</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tổng số:</span>
                <span>{students.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Đã chấm:</span>
                <span className="text-green-600">{completedStudents}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Lỗi:</span>
                <span className="text-red-600">{errorStudents}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Test Cases</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tổng số:</span>
                <span>{totalTestCases}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Bài tập:</span>
                <span>{problems.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Thời gian dự kiến:</span>
                <span>~{Math.ceil(totalTestCases * 0.5)}s</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Điều khiển chấm điểm</CardTitle>
            <div className="flex gap-2">
              {gradingStatus === 'idle' || gradingStatus === 'completed' ? (
                <Button onClick={handleStartGrading}>
                  <Play className="h-4 w-4 mr-2" />
                  Run Grading
                </Button>
              ) : (
                <Button variant="destructive" onClick={handleStopGrading}>
                  <Square className="h-4 w-4 mr-2" />
                  Stop Grading
                </Button>
              )}
              <Button variant="outline" onClick={() => window.location.reload()}>
                <RotateCcw className="h-4 w-4 mr-2" />
                Reset
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h4 className="font-medium mb-2">Log chấm điểm (Live):</h4>
              <ScrollArea className="h-64 w-full border rounded-md p-4">
                {gradingLogs.length === 0 ? (
                  <p className="text-muted-foreground text-sm">
                    Chưa có log. Nhấn "Run Grading" để bắt đầu.
                  </p>
                ) : (
                  <div className="space-y-1">
                    {gradingLogs.map((log, index) => (
                      <div key={index} className="text-sm font-mono">
                        <span className="text-muted-foreground">[{new Date().toLocaleTimeString()}]</span>{' '}
                        <span className={
                          log.includes('Accepted') ? 'text-green-600' :
                          log.includes('Wrong Answer') ? 'text-red-600' :
                          log.includes('Runtime Error') ? 'text-yellow-600' :
                          ''
                        }>
                          {log}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </ScrollArea>
            </div>

            {gradingStatus === 'completed' && (
              <Card className="bg-green-50 border-green-200">
                <CardContent className="pt-4">
                  <h4 className="font-medium text-green-800 mb-2">
                    ✅ Chấm điểm hoàn tất!
                  </h4>
                  <div className="space-y-2 text-sm text-green-700">
                    <div className="flex justify-between">
                      <span>Tổng số test case đã chạy:</span>
                      <span>{totalTestCases}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Học sinh hoàn tất:</span>
                      <span>{completedStudents}/{students.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Thời gian thực thi:</span>
                      <span>~{Math.ceil(totalTestCases * 0.5)}s</span>
                    </div>
                  </div>
                  
                  <div className="mt-4">
                    <h5 className="font-medium mb-2">Links nhanh đến chi tiết:</h5>
                    <div className="flex flex-wrap gap-2">
                      {students.slice(0, 3).map((student) => (
                        <Button asChild key={student.id} variant="outline" size="sm">
                          <Link to={`/students/${student.id}`}>
                            {student.name}
                            <ExternalLink className="h-3 w-3 ml-1" />
                          </Link>
                        </Button>
                      ))}
                      {students.length > 3 && (
                        <Button asChild variant="outline" size="sm">
                          <Link to="/dashboard">
                            View All Students
                            <ExternalLink className="h-3 w-3 ml-1" />
                          </Link>
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}