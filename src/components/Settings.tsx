import { useState } from 'react';
import { useGrading } from './GradingContext';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Separator } from './ui/separator';
import { Save, RotateCcw } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export function Settings() {
  const { settings, updateSettings } = useGrading();
  const [formData, setFormData] = useState(settings);
  const [hasChanges, setHasChanges] = useState(false);

  const handleInputChange = (field: keyof typeof settings, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setHasChanges(true);
  };

  const handleSave = () => {
    updateSettings(formData);
    setHasChanges(false);
    toast.success('Cài đặt đã được lưu thành công!');
  };

  const handleReset = () => {
    setFormData(settings);
    setHasChanges(false);
    toast.info('Đã khôi phục cài đặt ban đầu');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1>Settings</h1>
        <p className="text-muted-foreground">
          Cấu hình chung cho hệ thống chấm điểm
        </p>
      </div>

      <div className="grid gap-6 max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle>Cấu hình Worker</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="maxWorkers">Số lượng Worker tối đa</Label>
              <Input
                id="maxWorkers"
                type="number"
                min="1"
                max="16"
                value={formData.maxWorkers}
                onChange={(e) => handleInputChange('maxWorkers', parseInt(e.target.value))}
              />
              <p className="text-sm text-muted-foreground">
                Số lượng worker chạy song song khi chấm điểm (khuyến nghị: 4-8)
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Cài đặt mặc định</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="defaultScore">Điểm mặc định</Label>
                <Input
                  id="defaultScore"
                  type="number"
                  min="1"
                  value={formData.defaultScore}
                  onChange={(e) => handleInputChange('defaultScore', parseInt(e.target.value))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="defaultTimeLimit">Time Limit (ms)</Label>
                <Input
                  id="defaultTimeLimit"
                  type="number"
                  min="100"
                  value={formData.defaultTimeLimit}
                  onChange={(e) => handleInputChange('defaultTimeLimit', parseInt(e.target.value))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="defaultMemoryLimit">Memory Limit (MB)</Label>
                <Input
                  id="defaultMemoryLimit"
                  type="number"
                  min="1"
                  value={formData.defaultMemoryLimit}
                  onChange={(e) => handleInputChange('defaultMemoryLimit', parseInt(e.target.value))}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Cấu hình File System</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="encoding">Encoding</Label>
              <Select 
                value={formData.encoding} 
                onValueChange={(value) => handleInputChange('encoding', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="utf-8">UTF-8</SelectItem>
                  <SelectItem value="utf-16">UTF-16</SelectItem>
                  <SelectItem value="ascii">ASCII</SelectItem>
                  <SelectItem value="cp1252">CP1252 (Windows)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Separator />

            <div className="space-y-2">
              <Label htmlFor="studentPath">Đường dẫn thư mục học sinh</Label>
              <Input
                id="studentPath"
                value={formData.studentPath}
                onChange={(e) => handleInputChange('studentPath', e.target.value)}
                placeholder="/path/to/students"
              />
              <p className="text-sm text-muted-foreground">
                Thư mục chứa các folder bài nộp của học sinh
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="problemPath">Đường dẫn thư mục bài tập</Label>
              <Input
                id="problemPath"
                value={formData.problemPath}
                onChange={(e) => handleInputChange('problemPath', e.target.value)}
                placeholder="/path/to/problems"
              />
              <p className="text-sm text-muted-foreground">
                Thư mục chứa các bài tập và test case
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Thông tin phiên bản</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Phiên bản hệ thống:</span>
              <span>1.0.0</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Build:</span>
              <span>2024.03.15</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Python version:</span>
              <span>3.9.0</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Database:</span>
              <span className="text-green-600">Connected</span>
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-2">
          <Button onClick={handleSave} disabled={!hasChanges}>
            <Save className="h-4 w-4 mr-2" />
            Save Settings
          </Button>
          <Button variant="outline" onClick={handleReset} disabled={!hasChanges}>
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset
          </Button>
        </div>
      </div>
    </div>
  );
}