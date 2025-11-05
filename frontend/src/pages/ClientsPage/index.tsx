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

interface Client {
  code: string;
  name: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  mobile: string;
  bank: string;
  email: string;
}

const ClientsPage: React.FC = () => {
  const [clients, setClients] = useState<Client[]>([
    {
      code: "C001",
      name: "Alpha Corp",
      address: "123 Main St",
      city: "Skopje",
      postalCode: "1000",
      country: "Macedonia",
      mobile: "+38970123456",
      bank: "NLB Banka",
      email: "john@alphacorp.com",
    },
    {
      code: "C002",
      name: "Beta Solutions",
      address: "45 Industrial Rd",
      city: "Bitola",
      postalCode: "7000",
      country: "Macedonia",
      mobile: "+38970223344",
      bank: "Stopanska Banka",
      email: "jane@betasolutions.com",
    },
    {
      code: "C003",
      name: "City Housing",
      address: "78 Green Blvd",
      city: "Ohrid",
      postalCode: "6000",
      country: "Macedonia",
      mobile: "+38970333444",
      bank: "Halkbank",
      email: "andrej@cityhousing.com",
    },
  ]);

  const [field, setField] = useState<keyof Client>("name");
  const [operator, setOperator] = useState("contains");
  const [searchValue, setSearchValue] = useState("");

  const handleFilter = (client: Client) => {
    if (!searchValue.trim()) return true;

    const value = String(client[field]).toLowerCase();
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

  const filteredClients = clients.filter(handleFilter);

  const handleDelete = (code: string) => {
    setClients((prev) => prev.filter((client) => client.code !== code));
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h6" gutterBottom>
        Листа на Коминтенти
      </Typography>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, sm: 4, md: 3 }}>
          <FormControl fullWidth>
            <InputLabel>Поле</InputLabel>
            <Select
              value={field}
              label="Field"
              onChange={(e) => setField(e.target.value as keyof Client)}
            >
              <MenuItem value="code">Код</MenuItem>
              <MenuItem value="name">Име</MenuItem>
              <MenuItem value="city">Град</MenuItem>
              <MenuItem value="country">Држава</MenuItem>
              <MenuItem value="mobile">Телефон</MenuItem>
              <MenuItem value="bank">Банка</MenuItem>
              <MenuItem value="email">Емаил</MenuItem>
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
              <MenuItem value="equals">Еднакво</MenuItem>
              <MenuItem value="contains">Содржи</MenuItem>
              <MenuItem value="starts">Почнува со</MenuItem>
              <MenuItem value="ends">Завршува со</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        <Grid size={{ xs: 12, sm: 5, md: 4 }}>
          <TextField
            fullWidth
            label="Пребарувај..."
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
              {Object.keys(clients[0]).map((key) => (
                <TableCell key={key} sx={{ fontWeight: "bold" }}>
                  {key.charAt(0).toUpperCase() + key.slice(1)}
                </TableCell>
              ))}
              <TableCell sx={{ fontWeight: "bold" }}>Избриши</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredClients.map((client, index) => (
              <TableRow key={index}>
                {Object.values(client).map((value, idx) => (
                  <TableCell key={idx}>{value}</TableCell>
                ))}
                <TableCell>
                  <IconButton
                    color="error"
                    onClick={() => handleDelete(client.code)}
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

export default ClientsPage;
