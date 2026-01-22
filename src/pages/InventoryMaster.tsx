import { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Label } from '@/components/ui/label';
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Package,
  ChefHat,
  Filter,
  X,
} from 'lucide-react';
import { ingredients, menuItems } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { Ingredient } from '@/types';

export default function InventoryMaster() {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [isAddIngredientOpen, setIsAddIngredientOpen] = useState(false);
  const [isEditIngredientOpen, setIsEditIngredientOpen] = useState(false);
  const [isDeleteIngredientOpen, setIsDeleteIngredientOpen] = useState(false);
  const [isRecipeBuilderOpen, setIsRecipeBuilderOpen] = useState(false);
  const [selectedIngredient, setSelectedIngredient] = useState<Ingredient | null>(null);
  const [selectedMenuItem, setSelectedMenuItem] = useState<string | null>(null);
  const [recipeIngredients, setRecipeIngredients] = useState<{ id: string; name: string; quantity: string; unit: string }[]>([]);
  const [ingredientForm, setIngredientForm] = useState({
    name: '',
    unit: '',
    category: '',
    costPerUnit: '',
    lowStockThreshold: '',
    currentStock: ''
  });

  const filteredIngredients = ingredients.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'dry-store':
        return 'bg-amber-100 text-amber-800';
      case 'fridge':
        return 'bg-blue-100 text-blue-800';
      case 'freezer':
        return 'bg-cyan-100 text-cyan-800';
      case 'packaging':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const addRecipeIngredient = () => {
    setRecipeIngredients([...recipeIngredients, { id: '', name: '', quantity: '', unit: 'g' }]);
  };

  const removeRecipeIngredient = (index: number) => {
    setRecipeIngredients(recipeIngredients.filter((_, i) => i !== index));
  };

  const handleEditIngredient = (ingredient: Ingredient) => {
    setSelectedIngredient(ingredient);
    setIngredientForm({
      name: ingredient.name,
      unit: ingredient.unit,
      category: ingredient.category,
      costPerUnit: ingredient.costPerUnit.toString(),
      lowStockThreshold: ingredient.lowStockThreshold.toString(),
      currentStock: ingredient.currentStock.toString()
    });
    setIsEditIngredientOpen(true);
  };

  const handleDeleteIngredient = (ingredient: Ingredient) => {
    setSelectedIngredient(ingredient);
    setIsDeleteIngredientOpen(true);
  };

  const handleFormChange = (field: string, value: string) => {
    setIngredientForm(prev => ({ ...prev, [field]: value }));
  };

  const resetIngredientForm = () => {
    setIngredientForm({
      name: '',
      unit: '',
      category: '',
      costPerUnit: '',
      lowStockThreshold: '',
      currentStock: ''
    });
    setSelectedIngredient(null);
  };

  const handleAddIngredient = () => {
    // In real implementation, this would call an API
    console.log('Adding ingredient:', ingredientForm);
    resetIngredientForm();
    setIsAddIngredientOpen(false);
  };

  const handleUpdateIngredient = () => {
    // In real implementation, this would call an API
    console.log('Updating ingredient:', selectedIngredient?.id, ingredientForm);
    resetIngredientForm();
    setIsEditIngredientOpen(false);
  };

  const confirmDeleteIngredient = () => {
    // In real implementation, this would call an API
    console.log('Deleting ingredient:', selectedIngredient?.id);
    setSelectedIngredient(null);
    setIsDeleteIngredientOpen(false);
  };

  return (
    <AdminLayout title="Inventory Master" subtitle="Manage ingredients and recipes">
      <Tabs defaultValue="ingredients" className="space-y-6">
        <TabsList className="bg-muted/50">
          <TabsTrigger value="ingredients" className="gap-2">
            <Package className="h-4 w-4" />
            Ingredient Library
          </TabsTrigger>
          <TabsTrigger value="recipes" className="gap-2">
            <ChefHat className="h-4 w-4" />
            Recipe Builder
          </TabsTrigger>
        </TabsList>

        {/* Ingredients Tab */}
        <TabsContent value="ingredients" className="space-y-4">
          {/* Toolbar */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search ingredients..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-64 pl-10"
                />
              </div>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-40">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="dry-store">Dry Store</SelectItem>
                  <SelectItem value="fridge">Fridge</SelectItem>
                  <SelectItem value="freezer">Freezer</SelectItem>
                  <SelectItem value="packaging">Packaging</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Dialog open={isAddIngredientOpen} onOpenChange={(open) => {
              setIsAddIngredientOpen(open);
              if (!open) resetIngredientForm();
            }}>
              <DialogTrigger asChild>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  Add Ingredient
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New Ingredient</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label>Ingredient Name</Label>
                    <Input 
                      placeholder="e.g., Basmati Rice" 
                      value={ingredientForm.name}
                      onChange={(e) => handleFormChange('name', e.target.value)}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Unit</Label>
                      <Select value={ingredientForm.unit} onValueChange={(value) => handleFormChange('unit', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select unit" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="kg">Kilogram (kg)</SelectItem>
                          <SelectItem value="g">Gram (g)</SelectItem>
                          <SelectItem value="l">Litre (l)</SelectItem>
                          <SelectItem value="ml">Millilitre (ml)</SelectItem>
                          <SelectItem value="pcs">Pieces (pcs)</SelectItem>
                          <SelectItem value="packets">Packets</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Category</Label>
                      <Select value={ingredientForm.category} onValueChange={(value) => handleFormChange('category', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="dry-store">Dry Store</SelectItem>
                          <SelectItem value="fridge">Fridge</SelectItem>
                          <SelectItem value="freezer">Freezer</SelectItem>
                          <SelectItem value="packaging">Packaging</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label>Cost per Unit (₹)</Label>
                      <Input 
                        type="number" 
                        placeholder="0.00" 
                        value={ingredientForm.costPerUnit}
                        onChange={(e) => handleFormChange('costPerUnit', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Current Stock</Label>
                      <Input 
                        type="number" 
                        placeholder="0" 
                        value={ingredientForm.currentStock}
                        onChange={(e) => handleFormChange('currentStock', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Low Stock Threshold</Label>
                      <Input 
                        type="number" 
                        placeholder="10" 
                        value={ingredientForm.lowStockThreshold}
                        onChange={(e) => handleFormChange('lowStockThreshold', e.target.value)}
                      />
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsAddIngredientOpen(false)}>
                    Cancel
                  </Button>
                  <Button 
                    onClick={handleAddIngredient} 
                    disabled={!ingredientForm.name || !ingredientForm.unit || !ingredientForm.category}
                  >
                    Add Ingredient
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          {/* Ingredients Table */}
          <div className="rounded-xl border bg-card">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Ingredient</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Unit</TableHead>
                  <TableHead>Cost/Unit</TableHead>
                  <TableHead>Current Stock</TableHead>
                  <TableHead>Low Threshold</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredIngredients.map((item) => (
                  <TableRow key={item.id} className="group">
                    <TableCell className="font-medium">{item.name}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={cn('capitalize', getCategoryColor(item.category))}>
                        {item.category.replace('-', ' ')}
                      </Badge>
                    </TableCell>
                    <TableCell>{item.unit}</TableCell>
                    <TableCell>₹{item.costPerUnit}</TableCell>
                    <TableCell>
                      {item.currentStock} {item.unit}
                    </TableCell>
                    <TableCell>{item.lowStockThreshold}</TableCell>
                    <TableCell>
                      {item.currentStock <= item.lowStockThreshold ? (
                        <Badge className="status-badge-danger">Low Stock</Badge>
                      ) : (
                        <Badge className="status-badge-success">In Stock</Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                        <Button variant="ghost" size="icon" onClick={() => handleEditIngredient(item)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="text-destructive" onClick={() => handleDeleteIngredient(item)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Edit Ingredient Dialog */}
          <Dialog open={isEditIngredientOpen} onOpenChange={(open) => {
            setIsEditIngredientOpen(open);
            if (!open) resetIngredientForm();
          }}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Edit Ingredient</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Ingredient Name</Label>
                  <Input 
                    placeholder="e.g., Basmati Rice" 
                    value={ingredientForm.name}
                    onChange={(e) => handleFormChange('name', e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Unit</Label>
                    <Select value={ingredientForm.unit} onValueChange={(value) => handleFormChange('unit', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select unit" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="kg">Kilogram (kg)</SelectItem>
                        <SelectItem value="g">Gram (g)</SelectItem>
                        <SelectItem value="l">Litre (l)</SelectItem>
                        <SelectItem value="ml">Millilitre (ml)</SelectItem>
                        <SelectItem value="pcs">Pieces (pcs)</SelectItem>
                        <SelectItem value="packets">Packets</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Category</Label>
                    <Select value={ingredientForm.category} onValueChange={(value) => handleFormChange('category', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dry-store">Dry Store</SelectItem>
                        <SelectItem value="fridge">Fridge</SelectItem>
                        <SelectItem value="freezer">Freezer</SelectItem>
                        <SelectItem value="packaging">Packaging</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Cost per Unit (₹)</Label>
                    <Input 
                      type="number" 
                      placeholder="0.00" 
                      value={ingredientForm.costPerUnit}
                      onChange={(e) => handleFormChange('costPerUnit', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Current Stock</Label>
                    <Input 
                      type="number" 
                      placeholder="0" 
                      value={ingredientForm.currentStock}
                      onChange={(e) => handleFormChange('currentStock', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Low Stock Threshold</Label>
                    <Input 
                      type="number" 
                      placeholder="10" 
                      value={ingredientForm.lowStockThreshold}
                      onChange={(e) => handleFormChange('lowStockThreshold', e.target.value)}
                    />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsEditIngredientOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleUpdateIngredient}>
                  Update Ingredient
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* Delete Ingredient Dialog */}
          <AlertDialog open={isDeleteIngredientOpen} onOpenChange={setIsDeleteIngredientOpen}>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete Ingredient</AlertDialogTitle>
                <AlertDialogDescription>
                  Are you sure you want to delete <strong>{selectedIngredient?.name}</strong>? This action cannot be undone and will remove this ingredient from all recipes and stock records.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={confirmDeleteIngredient} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                  Delete Ingredient
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </TabsContent>

        {/* Recipes Tab */}
        <TabsContent value="recipes" className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-muted-foreground">
              Map ingredients to menu items for automated stock deduction
            </p>
            <Dialog open={isRecipeBuilderOpen} onOpenChange={setIsRecipeBuilderOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  Create Recipe
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Recipe Builder</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label>Menu Item</Label>
                    <Select onValueChange={setSelectedMenuItem}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a menu item" />
                      </SelectTrigger>
                      <SelectContent>
                        {menuItems.map((item) => (
                          <SelectItem key={item.id} value={item.id}>
                            {item.name} - ₹{item.price}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label>Ingredients</Label>
                      <Button variant="outline" size="sm" onClick={addRecipeIngredient}>
                        <Plus className="mr-1 h-4 w-4" />
                        Add Ingredient
                      </Button>
                    </div>

                    {recipeIngredients.map((ing, index) => (
                      <div key={index} className="flex items-center gap-3 rounded-lg border bg-muted/30 p-3">
                        <Select>
                          <SelectTrigger className="flex-1">
                            <SelectValue placeholder="Select ingredient" />
                          </SelectTrigger>
                          <SelectContent>
                            {ingredients.map((item) => (
                              <SelectItem key={item.id} value={item.id}>
                                {item.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <Input
                          type="number"
                          placeholder="Qty"
                          className="w-24"
                        />
                        <Select defaultValue="g">
                          <SelectTrigger className="w-24">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="g">g</SelectItem>
                            <SelectItem value="kg">kg</SelectItem>
                            <SelectItem value="ml">ml</SelectItem>
                            <SelectItem value="l">l</SelectItem>
                            <SelectItem value="pcs">pcs</SelectItem>
                          </SelectContent>
                        </Select>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeRecipeIngredient(index)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}

                    {recipeIngredients.length === 0 && (
                      <div className="rounded-lg border-2 border-dashed p-8 text-center text-muted-foreground">
                        Click "Add Ingredient" to start building the recipe
                      </div>
                    )}
                  </div>

                  <Button className="w-full">Save Recipe</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Recipe Cards */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {menuItems.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border bg-card p-5 transition-all hover:shadow-lg"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-sm text-muted-foreground">{item.category}</p>
                  </div>
                  <Badge variant="secondary">₹{item.price}</Badge>
                </div>

                <div className="mt-4 space-y-2">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Ingredients ({item.ingredients.length})
                  </p>
                  {item.ingredients.map((ing, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between rounded-lg bg-muted/50 px-3 py-2 text-sm"
                    >
                      <span>{ing.ingredientName}</span>
                      <span className="text-muted-foreground">
                        {ing.quantity}
                        {ing.unit}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    <Edit className="mr-1 h-4 w-4" />
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </AdminLayout>
  );
}
