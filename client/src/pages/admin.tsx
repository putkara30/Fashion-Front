import { Layout } from "@/components/layout";
import { useStore } from "@/lib/store-context";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Product } from "@/lib/ace-data";
import { Plus, Edit, Trash2, AlertCircle } from "lucide-react";

export default function AdminPage() {
  const { products, addProduct, updateProduct, deleteProduct } = useStore();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form State
  const [formData, setFormData] = useState<Partial<Product>>({
    name: "",
    category: "Hats",
    price: 0,
    stock: 0,
    description: "",
    tags: [],
    sizes: [],
    colors: [],
    isOnSale: false,
    isPreOrder: false
  });

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData(product);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this product?")) {
      deleteProduct(id);
    }
  };

  const handleSave = () => {
    const productData = {
      ...formData,
      id: editingProduct ? editingProduct.id : Math.random().toString(36).substr(2, 9),
      image: editingProduct?.image || "https://via.placeholder.com/300x400?text=New+Product", // Mock image upload
      rating: editingProduct?.rating || 0,
      reviewCount: editingProduct?.reviewCount || 0,
      dateAdded: editingProduct?.dateAdded || new Date().toISOString().split('T')[0],
      popularity: editingProduct?.popularity || 0,
    } as Product;

    if (editingProduct) {
      updateProduct(productData);
    } else {
      addProduct(productData);
    }
    setIsDialogOpen(false);
    setEditingProduct(null);
    setFormData({ name: "", category: "Hats", price: 0, stock: 0, description: "", tags: [], sizes: [], colors: [] });
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-8">
           <h1 className="text-3xl font-display font-bold uppercase">Product Management</h1>
           <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button onClick={() => { setEditingProduct(null); setFormData({}); }} className="rounded-none font-bold uppercase">
                   <Plus className="mr-2 h-4 w-4" /> Add New Product
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="font-bold uppercase text-xl">{editingProduct ? "Edit Product" : "Add New Product"}</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                   <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                         <Label>Name</Label>
                         <Input value={formData.name || ""} onChange={e => setFormData({...formData, name: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                         <Label>Category</Label>
                         <Select value={formData.category} onValueChange={(v: any) => setFormData({...formData, category: v})}>
                            <SelectTrigger><SelectValue /></SelectTrigger>
                            <SelectContent>
                               <SelectItem value="Hats">Hats</SelectItem>
                               <SelectItem value="Dresses">Dresses</SelectItem>
                               <SelectItem value="Bags">Bags</SelectItem>
                               <SelectItem value="Tops">Tops</SelectItem>
                            </SelectContent>
                         </Select>
                      </div>
                   </div>
                   
                   <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                         <Label>Price ($)</Label>
                         <Input type="number" value={formData.price || 0} onChange={e => setFormData({...formData, price: parseFloat(e.target.value)})} />
                      </div>
                      <div className="space-y-2">
                         <Label>Stock Quantity</Label>
                         <Input type="number" value={formData.stock || 0} onChange={e => setFormData({...formData, stock: parseInt(e.target.value)})} />
                      </div>
                   </div>

                   <div className="space-y-2">
                      <Label>Description</Label>
                      <Textarea value={formData.description || ""} onChange={e => setFormData({...formData, description: e.target.value})} />
                   </div>

                   <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                         <Label>Colors (comma separated)</Label>
                         <Input value={formData.colors?.join(", ") || ""} onChange={e => setFormData({...formData, colors: e.target.value.split(",").map(s => s.trim())})} />
                      </div>
                      <div className="space-y-2">
                         <Label>Tags (comma separated)</Label>
                         <Input value={formData.tags?.join(", ") || ""} onChange={e => setFormData({...formData, tags: e.target.value.split(",").map(s => s.trim())})} />
                      </div>
                   </div>
                   
                   <div className="space-y-2">
                      <Label className="mb-2 block">Sizes</Label>
                      <div className="flex gap-4">
                         {["XS", "S", "M", "L", "XL", "One Size"].map(size => (
                            <div key={size} className="flex items-center space-x-2">
                               <Checkbox 
                                  id={`size-${size}`} 
                                  checked={formData.sizes?.includes(size)}
                                  onCheckedChange={(checked) => {
                                     const current = formData.sizes || [];
                                     if (checked) setFormData({...formData, sizes: [...current, size]});
                                     else setFormData({...formData, sizes: current.filter(s => s !== size)});
                                  }}
                               />
                               <label htmlFor={`size-${size}`} className="text-sm font-medium">{size}</label>
                            </div>
                         ))}
                      </div>
                   </div>

                   <div className="flex gap-4">
                      <div className="flex items-center space-x-2">
                         <Checkbox id="sale" checked={formData.isOnSale} onCheckedChange={(c) => setFormData({...formData, isOnSale: c as boolean})} />
                         <label htmlFor="sale" className="font-bold">On Sale</label>
                      </div>
                      <div className="flex items-center space-x-2">
                         <Checkbox id="preorder" checked={formData.isPreOrder} onCheckedChange={(c) => setFormData({...formData, isPreOrder: c as boolean})} />
                         <label htmlFor="preorder" className="font-bold">Pre-Order</label>
                      </div>
                   </div>

                   <Button onClick={handleSave} className="w-full mt-4 font-bold uppercase">Save Product</Button>
                </div>
              </DialogContent>
           </Dialog>
        </div>

        <div className="border rounded-md">
           <Table>
              <TableHeader>
                 <TableRow>
                    <TableHead>Photo</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Stock</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                 </TableRow>
              </TableHeader>
              <TableBody>
                 {products.map((product) => (
                    <TableRow key={product.id}>
                       <TableCell><img src={product.image} className="w-10 h-10 object-cover rounded" /></TableCell>
                       <TableCell className="font-medium">{product.name}</TableCell>
                       <TableCell>{product.category}</TableCell>
                       <TableCell>${product.price.toFixed(2)}</TableCell>
                       <TableCell>
                          <div className="flex items-center gap-2">
                             {product.stock}
                             {product.stock === 0 && <span className="text-xs bg-red-100 text-red-800 px-1 rounded">Out</span>}
                             {product.stock > 0 && product.stock < 10 && <span className="text-xs bg-orange-100 text-orange-800 px-1 rounded">Low</span>}
                          </div>
                       </TableCell>
                       <TableCell>
                          {product.isPreOrder && <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded font-bold">Pre-Order</span>}
                          {product.isOnSale && <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded font-bold ml-1">Sale</span>}
                       </TableCell>
                       <TableCell className="text-right space-x-2">
                          <Button variant="ghost" size="icon" onClick={() => handleEdit(product)}><Edit className="h-4 w-4" /></Button>
                          <Button variant="ghost" size="icon" className="text-destructive" onClick={() => handleDelete(product.id)}><Trash2 className="h-4 w-4" /></Button>
                       </TableCell>
                    </TableRow>
                 ))}
              </TableBody>
           </Table>
        </div>
      </div>
    </Layout>
  );
}
