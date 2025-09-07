import { useState } from 'react';
import { useGrading } from './GradingContext';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Plus, Edit, Trash2 } from 'lucide-react';

interface ProblemFormData {
  name: string;
  folder: string;
  testCaseCount: number;
  timeLimit: number;
  memoryLimit: number;
  maxScore: number;
  evaluator: string;
}

export function Problems() {
  const { problems, updateProblem } = useGrading();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProblem, setEditingProblem] = useState<string | null>(null);
  const [formData, setFormData] = useState<ProblemFormData>({
    name: '',
    folder: '',
    testCaseCount: 5,
    timeLimit: 1000,
    memoryLimit: 256,
    maxScore: 10,
    evaluator: 'exact_match'
  });

  const handleEdit = (problemId: string) => {
    const problem = problems.find(p => p.id === problemId);
    if (problem) {
      setFormData({
        name: problem.name,
        folder: problem.folder,
        testCaseCount: problem.testCaseCount,
        timeLimit: problem.timeLimit,
        memoryLimit: problem.memoryLimit,
        maxScore: problem.maxScore,
        evaluator: problem.evaluator
      });
      setEditingProblem(problemId);
      setIsDialogOpen(true);
    }
  };

  const handleAddNew = () => {
    setFormData({
      name: '',
      folder: '',
      testCaseCount: 5,
      timeLimit: 1000,
      memoryLimit: 256,
      maxScore: 10,
      evaluator: 'exact_match'
    });
    setEditingProblem(null);
    setIsDialogOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingProblem) {
      updateProblem(editingProblem, formData);
    } else {
      // In a real app, this would create a new problem
      console.log('Creating new problem:', formData);
    }
    
    setIsDialogOpen(false);
    setEditingProblem(null);
  };

  const handleDelete = (problemId: string) => {
    // In a real app, this would delete the problem
    console.log('Deleting problem:', problemId);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Problems</h1>
          <p className="text-muted-foreground">
            Quản lý bài tập, số lượng test case và cấu hình evaluator
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleAddNew}>
              <Plus className="h-4 w-4 mr-2" />
              Add Problem
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingProblem ? 'Edit Problem' : 'Add New Problem'}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Tên bài tập</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Bài 1: Tổng hai số"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="folder">Folder chứa bài</Label>
                  <Input
                    id="folder"
                    value={formData.folder}
                    onChange={(e) => setFormData(prev => ({ ...prev, folder: e.target.value }))}
                    placeholder="/problems/sum"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="testCaseCount">Số test case</Label>
                  <Input
                    id="testCaseCount"
                    type="number"
                    value={formData.testCaseCount}
                    onChange={(e) => setFormData(prev => ({ ...prev, testCaseCount: parseInt(e.target.value) }))}
                    min="1"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timeLimit">Time Limit (ms)</Label>
                  <Input
                    id="timeLimit"
                    type="number"
                    value={formData.timeLimit}
                    onChange={(e) => setFormData(prev => ({ ...prev, timeLimit: parseInt(e.target.value) }))}
                    min="100"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="memoryLimit">Memory Limit (MB)</Label>
                  <Input
                    id="memoryLimit"
                    type="number"
                    value={formData.memoryLimit}
                    onChange={(e) => setFormData(prev => ({ ...prev, memoryLimit: parseInt(e.target.value) }))}
                    min="1"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="maxScore">Điểm tối đa</Label>
                  <Input
                    id="maxScore"
                    type="number"
                    value={formData.maxScore}
                    onChange={(e) => setFormData(prev => ({ ...prev, maxScore: parseInt(e.target.value) }))}
                    min="1"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="evaluator">Evaluator</Label>
                  <Select 
                    value={formData.evaluator} 
                    onValueChange={(value) => setFormData(prev => ({ ...prev, evaluator: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="exact_match">Exact Match</SelectItem>
                      <SelectItem value="ignore_whitespace">Ignore Whitespace</SelectItem>
                      <SelectItem value="numeric_comparison">Numeric Comparison</SelectItem>
                      <SelectItem value="custom_json">Custom JSON</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {formData.evaluator === 'custom_json' && (
                <div className="space-y-2">
                  <Label htmlFor="jsonConfig">JSON Evaluator Config</Label>
                  <Textarea
                    id="jsonConfig"
                    placeholder='{"tolerance": 1e-6, "type": "float"}'
                    rows={4}
                  />
                </div>
              )}

              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">
                  {editingProblem ? 'Update' : 'Create'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Danh sách bài tập</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tên problem</TableHead>
                <TableHead>Số test case</TableHead>
                <TableHead>Time Limit</TableHead>
                <TableHead>Memory Limit</TableHead>
                <TableHead>Max Score</TableHead>
                <TableHead>Evaluator</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {problems.map((problem) => (
                <TableRow key={problem.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{problem.name}</div>
                      <div className="text-sm text-muted-foreground">{problem.folder}</div>
                    </div>
                  </TableCell>
                  <TableCell>{problem.testCaseCount}</TableCell>
                  <TableCell>{problem.timeLimit}ms</TableCell>
                  <TableCell>{problem.memoryLimit}MB</TableCell>
                  <TableCell>{problem.maxScore}</TableCell>
                  <TableCell>
                    <code className="text-xs bg-muted px-2 py-1 rounded">
                      {problem.evaluator}
                    </code>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleEdit(problem.id)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleDelete(problem.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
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