import React, { useState } from "react";
import { Box, Button, TextField, Typography, Paper, Grid } from "@mui/material";

const ClientFormPage: React.FC = () => {
  const [formData, setFormData] = useState({
    code: "",
    name: "",
    address: "",
    city: "",
    country: "",
    phone1: "",
    phone2: "",
    bankAccount: "",
    bank: "",
    contactPerson: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    let error = "";

    switch (name) {
      case "code":
        if (!/^\d{0,5}$/.test(value)) {
          error = "Шифрата мора да има само бројки (макс. 5 цифри)";
        }
        break;
      case "name":
        if (value.length > 60) error = "Максимум 60 карактери";
        break;
      case "address":
        if (value.length > 60) error = "Максимум 60 карактери";
        break;
      case "city":
        if (value.length > 50) error = "Максимум 50 карактери";
        break;
      case "country":
        if (value.length > 50) error = "Максимум 50 карактери";
        break;
      case "phone1":
      case "phone2":
        if (value.length > 25) error = "Максимум 25 карактери";
        break;
      case "bankAccount":
        if (value.length > 15) error = "Максимум 15 карактери";
        break;
      case "bank":
        if (value.length > 30) error = "Максимум 30 карактери";
        break;
      case "contactPerson":
        if (value.length > 50) error = "Максимум 50 карактери";
        break;
    }

    setErrors((prev) => ({ ...prev, [name]: error }));
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const hasErrors = Object.values(errors).some((e) => e);
    if (hasErrors) {
      alert("Проверете ги полињата со грешки.");
      return;
    }

    console.log("Submitted:", formData);
    alert("Податоците се успешно снимени!");
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 4,
        backgroundColor: "#f4f6f8",
        minHeight: "100vh",
      }}
    >
      <Paper sx={{ p: 4, maxWidth: 800, width: "100%", borderRadius: 3 }}>
        <Typography
          variant="h5"
          align="center"
          gutterBottom
          sx={{ fontWeight: 600 }}
        >
          ОБРАБОТКА НА КОМИНТЕНТИ
        </Typography>

        <Box component="form" onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            {[
              { name: "code", label: "Шифра" },
              { name: "name", label: "Име" },
              { name: "address", label: "Адреса" },
              { name: "city", label: "Место" },
              { name: "country", label: "Држава" },
              { name: "phone1", label: "Телефон 1" },
              { name: "phone2", label: "Телефон 2" },
              { name: "bankAccount", label: "Жиро сметка" },
              { name: "bank", label: "Банка" },
              { name: "contactPerson", label: "Контакт лице" },
            ].map((field) => (
              <Grid key={field.name} size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label={field.label}
                  name={field.name}
                  value={(formData as any)[field.name]}
                  onChange={handleChange}
                  error={!!errors[field.name]}
                  helperText={errors[field.name]}
                />
              </Grid>
            ))}

            <Grid size={{ xs: 12 }}>
              <Button type="submit" variant="contained" color="primary">
                Сними
              </Button>{" "}
              <Button variant="outlined" color="secondary">
                Прекини
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Paper>
    </Box>
  );
};

export default ClientFormPage;
