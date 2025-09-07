import { Link } from 'react-router-dom';
import { useGrading } from './GradingContext';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Users, FileText, TestTube, Clock } from 'lucide-react';

export function Dashboard() {
  const { students, problems, gradingStatus } = useGrading();

  const totalStudents = students.length;
  const totalProblems = problems.length;
  const totalTestCases = problems.reduce((sum, p) => sum + p.testCaseCount, 0);
  const gradedStudents = students.filter(s => s.status === 'Graded').length;

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Graded':
        return <Badge variant="default" className="bg-green-500">✅ Graded</Badge>;
      case 'Pending':
        return <Badge variant="secondary">⏳ Pending</Badge>;
      case 'Error':
        return <Badge variant="destructive">❌ Error</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getGradingStatusBadge = () => {
    switch (gradingStatus) {
      case 'running':
        return <Badge variant="secondary">🔄 Running</Badge>;
      case 'completed':
        return <Badge variant="default" className="bg-green-500">✅ Completed</Badge>;
      default:
        return <Badge variant="outline">⏸️ Idle</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1>Dashboard</h1>
        <p className="text-muted-foreground">
          Tổng quan về các bài tập, học sinh và trạng thái chấm điểm
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tổng số học sinh</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalStudents}</div>
            <p className="text-xs text-muted-foreground">
              {gradedStudents} đã chấm điểm
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tổng số bài tập</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalProblems}</div>
            <p className="text-xs text-muted-foreground">
              Bài tập được cấu hình
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tổng số test case</CardTitle>
            <TestTube className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalTestCases}</div>
            <p className="text-xs text-muted-foreground">
              Trên tất cả bài tập
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Trạng thái chấm</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{getGradingStatusBadge()}</div>
            <p className="text-xs text-muted-foreground">
              Hệ thống chấm điểm
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Danh sách học sinh</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tên</TableHead>
                <TableHead>Số bài nộp</TableHead>
                <TableHead>Tổng điểm</TableHead>
                <TableHead>Trạng thái chấm</TableHead>
                <TableHead>Thao tác</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {students.map((student) => (
                <TableRow key={student.id}>
                  <TableCell className="font-medium">{student.name}</TableCell>
                  <TableCell>{student.totalSubmissions}</TableCell>
                  <TableCell>
                    <span className="font-mono">
                      {student.totalScore}/{student.maxScore}
                    </span>
                    <span className="text-muted-foreground ml-2">
                      ({Math.round((student.totalScore / student.maxScore) * 100)}%)
                    </span>
                  </TableCell>
                  <TableCell>{getStatusBadge(student.status)}</TableCell>
                  <TableCell>
                    <Button asChild variant="outline" size="sm">
                      <Link to={`/students/${student.id}`}>
                        Xem chi tiết
                      </Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}