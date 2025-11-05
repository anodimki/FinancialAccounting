import { Card, CardMedia } from "@mui/material";
import styles from "./styles.module.scss";
import Image from "/vite.svg";
import PlaceIcon from "@mui/icons-material/Place";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import LaunchIcon from "@mui/icons-material/Launch";
import LanguageIcon from "@mui/icons-material/Language";
import home_phone from "/vite.svg";
import hours_phone from "/vite.svg";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";

const Footer = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return (
    <footer className={styles.footer}>
      <div className={styles.logo}>
        <Card
          sx={{
            padding: 0,
            borderRadius: 0,
            boxShadow: "none",
            backgroundColor: "transparent",
          }}
        >
          <CardMedia
            component="img"
            height="100"
            image={Image}
            sx={{
              cursor: "pointer",
              borderRadius: 0,
              width: "120px",
              "@media (max-width:768px)": {
                height: "100px",
                width: "120px",
                margin: "auto",
              },
            }}
          />
        </Card>
      </div>
      <div className={styles.contact}>
        <ul className={styles.list}>
          <li>
            <PlaceIcon />
            <p>
              ул.Народен Фронт бр.19а лок.39, 1000 Скопје, ТЦ Беверли
              Хилс-приземје
            </p>
          </li>
          <li>
            <img src={home_phone} alt="home_phone" width="25" height="25" />
            <p>02/3 208 707</p>
          </li>
          <li>
            <img src={hours_phone} alt="home_phone" width="25" height="25" />
            <p>+389 70 234 574</p>
          </li>
          <li>
            <PhoneIcon />
            <p>+389 71 415 544</p>
          </li>
          <li>
            <EmailIcon />
            <p>cityhousing.sk@gmail.com</p>
          </li>
          <li>
            <LanguageIcon />
            <p>
              <a href="https://www.cityhousing.com.mk/">
                www.cityhousing.com.mk
              </a>
            </p>
          </li>
        </ul>
      </div>
      <div>
        <ul className={styles.list_links}>
          <li>
            <LaunchIcon />
            <button
              onClick={() => navigate("/unpaid-invoices")}
              style={{ color: "black" }}
            >
              Неплатени Фактури
            </button>
          </li>
          <li>
            <LaunchIcon />
            <button
              onClick={() => navigate("/payments")}
              style={{ color: "black" }}
            >
              Плаќања
            </button>
          </li>
          <li>
            <LaunchIcon />
            <button
              onClick={() => navigate("/privacy-policy")}
              style={{ color: "black" }}
            >
              Политики на Приватност
            </button>
          </li>
          <li>
            <LaunchIcon />
            <button
              onClick={() => navigate("/help")}
              style={{ color: "black" }}
            >
              Помош
            </button>
          </li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
