import React, { useState } from "react";
import {
  Box,
  TextField,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  MenuItem,
  Grid,
  Select,
  FormControl,
  InputLabel,
  IconButton,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

interface Conto {
  code: string;
  description: string;
  dolzi: number;
  pobaruva: number;
  deviznoDolzi: number;
  deviznoPobaruva: number;
  valuta: string;
  sintetika: string;
  klasa: string;
}

const ContoAccountsPage: React.FC = () => {
  const [conta, setConta] = useState<Conto[]>([
    {
      code: "1000000001",
      description: "Каса",
      dolzi: 12000.0,
      pobaruva: 22000.0,
      deviznoDolzi: 1500.0,
      deviznoPobaruva: 1700.0,
      valuta: "EUR",
      sintetika: "100",
      klasa: "1",
    },
    {
      code: "2000000002",
      description: "Банка",
      dolzi: 52000.0,
      pobaruva: 48000.0,
      deviznoDolzi: 1300.0,
      deviznoPobaruva: 1100.0,
      valuta: "USD",
      sintetika: "200",
      klasa: "2",
    },
    {
      code: "3000000003",
      description: "Материјали",
      dolzi: 35000.0,
      pobaruva: 31000.0,
      deviznoDolzi: 900.0,
      deviznoPobaruva: 800.0,
      valuta: "EUR",
      sintetika: "300",
      klasa: "3",
    },
  ]);

  const [field, setField] = useState<keyof Conto>("description");
  const [operator, setOperator] = useState("contains");
  const [searchValue, setSearchValue] = useState("");

  const handleFilter = (konto: Conto) => {
    if (!searchValue.trim()) return true; // show all until typing starts

    const value = String(konto[field]).toLowerCase();
    const search = searchValue.toLowerCase();

    switch (operator) {
      case "equals":
        return value === search;
      case "starts":
        return value.startsWith(search);
      case "ends":
        return value.endsWith(search);
      default:
        return value.includes(search);
    }
  };

  const filteredConta = conta.filter(handleFilter);

  const handleDelete = (code: string) => {
    setConta((prev) => prev.filter((konto) => konto.code !== code));
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h6" gutterBottom>
        Листа на Конта
      </Typography>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, sm: 4, md: 3 }}>
          <FormControl fullWidth>
            <InputLabel>Поле</InputLabel>
            <Select
              value={field}
              label="Поле"
              onChange={(e) => setField(e.target.value as keyof Conto)}
            >
              <MenuItem value="code">Шифра</MenuItem>
              <MenuItem value="description">Опис</MenuItem>
              <MenuItem value="dolzi">Должи</MenuItem>
              <MenuItem value="pobaruva">Побарува</MenuItem>
              <MenuItem value="deviznoDolzi">Девизно должи</MenuItem>
              <MenuItem value="deviznoPobaruva">Девизно побарува</MenuItem>
              <MenuItem value="valuta">Валута</MenuItem>
              <MenuItem value="sintetika">Синтетика</MenuItem>
              <MenuItem value="klasa">Класа</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        <Grid size={{ xs: 12, sm: 3, md: 2 }}>
          <FormControl fullWidth>
            <InputLabel>Услов</InputLabel>
            <Select
              value={operator}
              label="Услов"
              onChange={(e) => setOperator(e.target.value)}
            >
              <MenuItem value="equals">=</MenuItem>
              <MenuItem value="contains">Содржи</MenuItem>
              <MenuItem value="starts">Почнува со</MenuItem>
              <MenuItem value="ends">Завршува со</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        <Grid size={{ xs: 12, sm: 5, md: 4 }}>
          <TextField
            fullWidth
            label="Пребарај..."
            variant="outlined"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
        </Grid>
      </Grid>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: "bold" }}>Шифра</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Опис</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Должи</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Побарува</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Девизно должи</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>
                Девизно побарува
              </TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Валута</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Синтетика</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Класа</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Избриши</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredConta.map((konto, index) => (
              <TableRow key={index}>
                <TableCell>{konto.code}</TableCell>
                <TableCell>{konto.description}</TableCell>
                <TableCell>{konto.dolzi.toFixed(2)}</TableCell>
                <TableCell>{konto.pobaruva.toFixed(2)}</TableCell>
                <TableCell>{konto.deviznoDolzi.toFixed(2)}</TableCell>
                <TableCell>{konto.deviznoPobaruva.toFixed(2)}</TableCell>
                <TableCell>{konto.valuta}</TableCell>
                <TableCell>{konto.sintetika}</TableCell>
                <TableCell>{konto.klasa}</TableCell>
                <TableCell>
                  <IconButton
                    color="error"
                    onClick={() => handleDelete(konto.code)}
                  >
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default ContoAccountsPage;
