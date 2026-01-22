import { AdminLayout } from '@/components/layout/AdminLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  BarChart3,
  PieChart,
  TrendingDown,
  AlertTriangle,
  Calendar,
  Download,
  RefreshCw,
} from 'lucide-react';
import { varianceItems, wastageBreakdown, branches } from '@/data/mockData';
import { cn } from '@/lib/utils';
import {
  PieChart as RechartsPie,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';

export default function ReportsVariance() {
  const totalVarianceCost = varianceItems.reduce((acc, item) => {
    return acc + Math.abs(item.variance) * 100; // Assuming ₹100 per unit average
  }, 0);

  const highVarianceItems = varianceItems.filter(
    (item) => Math.abs(item.variancePercentage) > 5
  );

  const varianceChartData = varianceItems.map((item) => ({
    name: item.ingredientName,
    expected: item.expectedStock,
    actual: item.actualStock,
    variance: Math.abs(item.variance),
  }));

  return (
    <AdminLayout title="Reports & Variance" subtitle="Track discrepancies and wastage">
      <Tabs defaultValue="variance" className="space-y-6">
        <div className="flex items-center justify-between">
          <TabsList className="bg-muted/50">
            <TabsTrigger value="variance" className="gap-2">
              <BarChart3 className="h-4 w-4" />
              Daily Variance
            </TabsTrigger>
            <TabsTrigger value="wastage" className="gap-2">
              <PieChart className="h-4 w-4" />
              Wastage Analysis
            </TabsTrigger>
          </TabsList>

          <div className="flex items-center gap-3">
            <Select defaultValue="1">
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Select branch" />
              </SelectTrigger>
              <SelectContent>
                {branches.map((branch) => (
                  <SelectItem key={branch.id} value={branch.id}>
                    {branch.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="outline" className="gap-2">
              <Calendar className="h-4 w-4" />
              Today
            </Button>
            <Button variant="outline" size="icon">
              <RefreshCw className="h-4 w-4" />
            </Button>
            <Button variant="outline" className="gap-2">
              <Download className="h-4 w-4" />
              Export
            </Button>
          </div>
        </div>

        {/* Variance Tab */}
        <TabsContent value="variance" className="space-y-6">
          {/* Summary Cards */}
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Total Items Tracked
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{varianceItems.length}</p>
              </CardContent>
            </Card>
            <Card className="border-destructive/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-destructive">
                  High Variance Items
                </CardTitle>
              </CardHeader>
              <CardContent className="flex items-center justify-between">
                <p className="text-3xl font-bold text-destructive">
                  {highVarianceItems.length}
                </p>
                <AlertTriangle className="h-8 w-8 text-destructive/30" />
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Estimated Loss
                </CardTitle>
              </CardHeader>
              <CardContent className="flex items-center justify-between">
                <p className="text-3xl font-bold text-destructive">
                  ₹{totalVarianceCost.toLocaleString()}
                </p>
                <TrendingDown className="h-8 w-8 text-destructive/30" />
              </CardContent>
            </Card>
          </div>

          {/* Variance Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Stock Variance Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={varianceChartData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="name" className="text-xs" />
                    <YAxis className="text-xs" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        borderColor: 'hsl(var(--border))',
                        borderRadius: '8px',
                      }}
                    />
                    <Bar dataKey="expected" fill="hsl(var(--chart-2))" name="Expected" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="actual" fill="hsl(var(--chart-3))" name="Actual" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Variance Table */}
          <Card>
            <CardHeader>
              <CardTitle>Detailed Variance Report</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Ingredient</TableHead>
                    <TableHead className="text-right">Opening Stock</TableHead>
                    <TableHead className="text-right">+ Purchases</TableHead>
                    <TableHead className="text-right">- Consumption</TableHead>
                    <TableHead className="text-right">= Expected</TableHead>
                    <TableHead className="text-right">Actual</TableHead>
                    <TableHead className="text-right">Variance</TableHead>
                    <TableHead className="text-right">% Diff</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {varianceItems.map((item) => {
                    const isHighVariance = Math.abs(item.variancePercentage) > 5;
                    return (
                      <TableRow
                        key={item.ingredientId}
                        className={cn(isHighVariance && 'bg-destructive/5')}
                      >
                        <TableCell className="font-medium">
                          {item.ingredientName}
                          {isHighVariance && (
                            <AlertTriangle className="ml-2 inline h-4 w-4 text-destructive" />
                          )}
                        </TableCell>
                        <TableCell className="text-right">{item.openingStock} kg</TableCell>
                        <TableCell className="text-right text-success">+{item.purchases} kg</TableCell>
                        <TableCell className="text-right text-muted-foreground">
                          -{item.theoreticalConsumption} kg
                        </TableCell>
                        <TableCell className="text-right font-medium">{item.expectedStock} kg</TableCell>
                        <TableCell className="text-right font-medium">{item.actualStock} kg</TableCell>
                        <TableCell
                          className={cn(
                            'text-right font-medium',
                            item.variance < 0 ? 'text-destructive' : 'text-success'
                          )}
                        >
                          {item.variance > 0 ? '+' : ''}{item.variance} kg
                        </TableCell>
                        <TableCell className="text-right">
                          <Badge
                            className={cn(
                              isHighVariance
                                ? 'bg-destructive/10 text-destructive'
                                : 'bg-success/10 text-success'
                            )}
                          >
                            {item.variancePercentage.toFixed(1)}%
                          </Badge>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Wastage Tab */}
        <TabsContent value="wastage" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Wastage Pie Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Wastage by Reason</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[350px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsPie>
                      <Pie
                        data={wastageBreakdown}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={120}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, percent }) =>
                          `${name} ${(percent * 100).toFixed(0)}%`
                        }
                      >
                        {wastageBreakdown.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </RechartsPie>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Wastage Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Wastage Breakdown</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {wastageBreakdown.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between rounded-lg border p-4"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="h-4 w-4 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <div>
                        <p className="font-medium">{item.reason}</p>
                        <p className="text-sm text-muted-foreground">
                          {item.value}% of total wastage
                        </p>
                      </div>
                    </div>
                    <p className="text-xl font-bold">{item.value}%</p>
                  </div>
                ))}

                <div className="rounded-lg bg-muted/50 p-4">
                  <p className="text-sm font-medium text-muted-foreground">
                    💡 Insight
                  </p>
                  <p className="mt-1 text-sm">
                    <strong>40% of wastage is from burnt food.</strong> Consider reviewing cooking
                    procedures and training staff on temperature control.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </AdminLayout>
  );
}
