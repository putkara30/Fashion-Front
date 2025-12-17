import { Layout } from "@/components/layout";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function SizeGuidePage() {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-4xl font-display font-bold uppercase mb-4 text-center">Size Guide</h1>
        <p className="text-center text-muted-foreground mb-12">Find your perfect fit with our comprehensive size charts.</p>

        <Tabs defaultValue="tops" className="w-full">
          <TabsList className="grid w-full grid-cols-3 rounded-none bg-secondary h-12">
            <TabsTrigger value="tops" className="rounded-none font-bold uppercase data-[state=active]:bg-black data-[state=active]:text-white">Tops & Dresses</TabsTrigger>
            <TabsTrigger value="bottoms" className="rounded-none font-bold uppercase data-[state=active]:bg-black data-[state=active]:text-white">Bottoms</TabsTrigger>
            <TabsTrigger value="shoes" className="rounded-none font-bold uppercase data-[state=active]:bg-black data-[state=active]:text-white">Shoes</TabsTrigger>
          </TabsList>
          
          <TabsContent value="tops" className="mt-8">
            <h3 className="text-xl font-bold uppercase mb-4">Women's Tops & Dresses</h3>
            <div className="border border-black rounded-none overflow-hidden">
              <Table>
                <TableHeader className="bg-secondary">
                  <TableRow>
                    <TableHead className="font-bold text-black uppercase">Size</TableHead>
                    <TableHead className="font-bold text-black uppercase">US Size</TableHead>
                    <TableHead className="font-bold text-black uppercase">Bust (in)</TableHead>
                    <TableHead className="font-bold text-black uppercase">Waist (in)</TableHead>
                    <TableHead className="font-bold text-black uppercase">Hips (in)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-bold">XS</TableCell>
                    <TableCell>0-2</TableCell>
                    <TableCell>31-32</TableCell>
                    <TableCell>24-25</TableCell>
                    <TableCell>34-35</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-bold">S</TableCell>
                    <TableCell>4-6</TableCell>
                    <TableCell>33-34</TableCell>
                    <TableCell>26-27</TableCell>
                    <TableCell>36-37</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-bold">M</TableCell>
                    <TableCell>8-10</TableCell>
                    <TableCell>35-36</TableCell>
                    <TableCell>28-29</TableCell>
                    <TableCell>38-39</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-bold">L</TableCell>
                    <TableCell>12-14</TableCell>
                    <TableCell>37-39</TableCell>
                    <TableCell>30-32</TableCell>
                    <TableCell>40-42</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-bold">XL</TableCell>
                    <TableCell>16</TableCell>
                    <TableCell>40-42</TableCell>
                    <TableCell>33-35</TableCell>
                    <TableCell>43-45</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
            <div className="mt-8 p-6 bg-secondary/30 border border-border">
              <h4 className="font-bold uppercase mb-2">How to Measure</h4>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li><strong>Bust:</strong> Measure around the fullest part of your bust.</li>
                <li><strong>Waist:</strong> Measure around your natural waistline, keeping the tape comfortably loose.</li>
                <li><strong>Hips:</strong> Measure around the fullest part of your hips.</li>
              </ul>
            </div>
          </TabsContent>
          
          <TabsContent value="bottoms" className="mt-8">
            <h3 className="text-xl font-bold uppercase mb-4">Women's Bottoms</h3>
             <div className="border border-black rounded-none overflow-hidden">
              <Table>
                <TableHeader className="bg-secondary">
                  <TableRow>
                    <TableHead className="font-bold text-black uppercase">Size</TableHead>
                    <TableHead className="font-bold text-black uppercase">US Size</TableHead>
                    <TableHead className="font-bold text-black uppercase">Waist (in)</TableHead>
                    <TableHead className="font-bold text-black uppercase">Hips (in)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-bold">XS</TableCell>
                    <TableCell>24-25</TableCell>
                    <TableCell>24-25</TableCell>
                    <TableCell>34-35</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-bold">S</TableCell>
                    <TableCell>26-27</TableCell>
                    <TableCell>26-27</TableCell>
                    <TableCell>36-37</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-bold">M</TableCell>
                    <TableCell>28-29</TableCell>
                    <TableCell>28-29</TableCell>
                    <TableCell>38-39</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-bold">L</TableCell>
                    <TableCell>30-31</TableCell>
                    <TableCell>30-31</TableCell>
                    <TableCell>40-41</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </TabsContent>

           <TabsContent value="shoes" className="mt-8">
            <h3 className="text-xl font-bold uppercase mb-4">Footwear</h3>
             <div className="border border-black rounded-none overflow-hidden">
              <Table>
                <TableHeader className="bg-secondary">
                  <TableRow>
                    <TableHead className="font-bold text-black uppercase">US Size</TableHead>
                    <TableHead className="font-bold text-black uppercase">EU Size</TableHead>
                    <TableHead className="font-bold text-black uppercase">UK Size</TableHead>
                    <TableHead className="font-bold text-black uppercase">Inches</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-bold">6</TableCell>
                    <TableCell>36-37</TableCell>
                    <TableCell>4</TableCell>
                    <TableCell>9.0</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-bold">7</TableCell>
                    <TableCell>37-38</TableCell>
                    <TableCell>5</TableCell>
                    <TableCell>9.25</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-bold">8</TableCell>
                    <TableCell>38-39</TableCell>
                    <TableCell>6</TableCell>
                    <TableCell>9.5</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-bold">9</TableCell>
                    <TableCell>39-40</TableCell>
                    <TableCell>7</TableCell>
                    <TableCell>9.875</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-bold">10</TableCell>
                    <TableCell>40-41</TableCell>
                    <TableCell>8</TableCell>
                    <TableCell>10.18</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
