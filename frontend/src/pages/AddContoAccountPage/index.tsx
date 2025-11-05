import React, { useState } from "react";
import { Box, Button, Grid, TextField, Typography, Paper } from "@mui/material";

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

const AddContoFormPage: React.FC = () => {
  const [conto, setConto] = useState<Conto>({
    code: "",
    description: "",
    dolzi: 0,
    pobaruva: 0,
    deviznoDolzi: 0,
    deviznoPobaruva: 0,
    valuta: "",
    sintetika: "",
    klasa: "",
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    // Validation and derived fields
    if (name === "code") {
      // allow only digits
      if (!/^\d*$/.test(value)) return;

      let newCode = value.slice(0, 10); // max 10 digits
      const newSintetika = newCode.slice(0, 3);
      const newKlasa = newCode.charAt(0);

      setConto({
        ...conto,
        code: newCode,
        sintetika: newSintetika,
        klasa: newKlasa,
      });
      return;
    }

    if (
      ["dolzi", "pobaruva", "deviznoDolzi", "deviznoPobaruva"].includes(name)
    ) {
      // numeric fields with 14.2 precision
      const numericValue = value.replace(/[^0-9.]/g, "");
      setConto({
        ...conto,
        [name]: numericValue ? parseFloat(numericValue) : 0,
      });
      return;
    }

    if (name === "valuta") {
      setConto({ ...conto, valuta: value.toUpperCase().slice(0, 3) });
      return;
    }

    if (name === "description") {
      setConto({ ...conto, description: value.slice(0, 60) });
      return;
    }

    setConto({ ...conto, [name]: value });
  };

  const validateForm = () => {
    let tempErrors: { [key: string]: string } = {};

    if (conto.code.length !== 10)
      tempErrors.code = "Шифрата мора да има точно 10 цифри.";
    if (!conto.description) tempErrors.description = "Внесете опис на конто.";
    if (!conto.valuta || conto.valuta.length !== 3)
      tempErrors.valuta = "Валутата мора да има 3 букви (пример: EUR).";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    console.log("New Conto added:", conto);
    alert("Успешно додадено конто!");
    setConto({
      code: "",
      description: "",
      dolzi: 0,
      pobaruva: 0,
      deviznoDolzi: 0,
      deviznoPobaruva: 0,
      valuta: "",
      sintetika: "",
      klasa: "",
    });
  };

  return (
    <Box sx={{ p: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h6" gutterBottom>
          Додади ново Конто
        </Typography>

        <form onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              {" "}
              <TextField
                fullWidth
                label="Шифра"
                name="code"
                value={conto.code}
                onChange={handleChange}
                error={!!errors.code}
                helperText={errors.code}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 8 }}>
              {" "}
              <TextField
                fullWidth
                label="Опис (до 60 знаци)"
                name="description"
                value={conto.description}
                onChange={handleChange}
                error={!!errors.description}
                helperText={errors.description}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              {" "}
              <TextField
                fullWidth
                label="Должи (14.2)"
                name="dolzi"
                value={conto.dolzi}
                onChange={handleChange}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              {" "}
              <TextField
                fullWidth
                label="Побарува (14.2)"
                name="pobaruva"
                value={conto.pobaruva}
                onChange={handleChange}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              {" "}
              <TextField
                fullWidth
                label="Девизно Должи"
                name="deviznoDolzi"
                value={conto.deviznoDolzi}
                onChange={handleChange}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <TextField
                fullWidth
                label="Девизно Побарува"
                name="deviznoPobaruva"
                value={conto.deviznoPobaruva}
                onChange={handleChange}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <TextField
                fullWidth
                label="Валута (3 букви)"
                name="valuta"
                value={conto.valuta}
                onChange={handleChange}
                error={!!errors.valuta}
                helperText={errors.valuta}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <TextField
                fullWidth
                label="Синтетика"
                name="sintetika"
                value={conto.sintetika}
                InputProps={{ readOnly: true }}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <TextField
                fullWidth
                label="Класа"
                name="klasa"
                value={conto.klasa}
                InputProps={{ readOnly: true }}
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <Button type="submit" variant="contained" color="primary">
                Додади Конто
              </Button>
            </Grid>
          </Grid>
        </form>
      </Paper>
    </Box>
  );
};

export default AddContoFormPage;
