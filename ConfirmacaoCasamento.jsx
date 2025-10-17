casamento-melany-felton/
│
├── src/
│   └── ConfirmacaoCasamento.jsx
│
├── package.json
├── index.html
├── README.md
import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { motion } from "framer-motion";

export default function ConfirmacaoCasamento() {
  const [nome, setNome] = useState("");
  const [confirmados, setConfirmados] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem("confirmados");
    if (stored) setConfirmados(JSON.parse(stored));
  }, []);

  const handleConfirmar = () => {
    if (!nome.trim()) return;
    const novo = [...confirmados, { nome, data: new Date().toLocaleString() }];
    setConfirmados(novo);
    localStorage.setItem("confirmados", JSON.stringify(novo));
    setNome("");
  };

  return (
    <div className="min-h-screen bg-[#F8F5F0] flex flex-col items-center p-8">
      <motion.h1 
        className="text-4xl font-serif text-[#1C1C1C] mb-6"
        initial={{ opacity: 0, y: -20 }} 
        animate={{ opacity: 1, y: 0 }} 
      >
        Confirmação de Presença — Melany & Felton
      </motion.h1>

      <Card className="w-full max-w-md mb-8 shadow-lg border-0 bg-white/80">
        <CardContent className="p-6">
          <p className="text-center text-[#3E3E3E] mb-4 font-light">
            Estamos muito felizes em celebrar este momento contigo 💍<br/>Por favor, confirma a tua presença.
          </p>
          <div className="flex gap-2">
            <Input
              placeholder="Digite o seu nome completo"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="bg-[#FDFDFB] border-[#E3C6A4] focus:ring-[#D4AF37]"
            />
            <Button onClick={handleConfirmar} className="bg-[#D4AF37] text-white hover:bg-[#B9972C]">
              Confirmar
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="w-full max-w-lg shadow-md bg-white/70 border-0">
        <CardContent className="p-6">
          <h2 className="text-xl font-semibold mb-4 text-[#1E1E1E]">Lista de Confirmados</h2>
          {confirmados.length === 0 ? (
            <p className="text-gray-500 text-sm">Ainda não há confirmações.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nome</TableHead>
                  <TableHead>Data</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {confirmados.map((p, i) => (
                  <TableRow key={i}>
                    <TableCell>{p.nome}</TableCell>
                    <TableCell>{p.data}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
