import {
  Avatar,
  Button,
  Card,
  CardMedia,
  IconButton,
  Menu,
  MenuItem,
  Typography,
} from "@mui/material";
import styles from "./styles.module.scss";
import { useNavigate } from "react-router-dom";
import Image from "/vite.svg";
import React, { useEffect, useState } from "react";
import HomeIcon from "@mui/icons-material/Home";
import FileCopyIcon from "@mui/icons-material/FileCopy";
import PaymentsIcon from "@mui/icons-material/Payments";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CloseIcon from "@mui/icons-material/Close";
import MenuIcon from "@mui/icons-material/Menu";

const Header = () => {
  const navigate = useNavigate();
  const [anchorElUser, setAnchorElUser] = React.useState<null | HTMLElement>(
    null,
  );
  const [isMobile, setIsMobile] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);

  //   useEffect(() => {
  //     setAdminTokenWrapper();
  //     fetchHouseholdsWrapper();
  //     const checkMobileView = () => {
  //       setIsMobile(window.innerWidth <= 768);
  //     };

  //     window.addEventListener("resize", checkMobileView);
  //     checkMobileView(); // Initial check

  //     return () => {
  //       window.removeEventListener("resize", checkMobileView);
  //     };
  //   }, []);

  const toggleMobileMenu = () => {
    setOpenMenu((prev) => !prev);
  };

  const closeMobileMenu = () => {
    setOpenMenu(false);
  };

  const navigateToHomePage = () => {
    closeMobileMenu();
    navigate("/home");
  };

  const navigateToClientsPage = () => {
    closeMobileMenu();
    navigate("/clients");
  };

  const navigateToClientFormPage = () => {
    closeMobileMenu();
    navigate("/clientform");
  };

  const navigateToContoAccountsPage = () => {
    closeMobileMenu();
    handleCloseUserMenu();
    navigate("/conto-accounts");
  };

  const navigateToAddContoAccountPage = () => {
    closeMobileMenu();
    navigate("/add-conto-account");
  };

  const navigateToPayment = () => {
    closeMobileMenu();
    navigate("/payments");
  };

  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const handleSignOut = () => {
    // signOut();
    handleCloseUserMenu();
    // setShowLoginWrapper();
    navigate("/welcome");
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (
        isMobile &&
        openMenu &&
        !target.closest(`.${styles.mobileDivMenu}`) &&
        !target.closest(".MuiIconButton-root")
      ) {
        closeMobileMenu();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMobile, openMenu]);

  return (
    <div className={styles.wrapper}>
      {!isMobile && (
        <>
          <Card
            className={styles.imageContainer}
            sx={{ padding: 0, borderRadius: 0, boxShadow: "none" }}
          >
            <CardMedia
              component="img"
              height="80"
              image={Image}
              sx={{ cursor: "pointer", borderRadius: 0 }}
              onClick={navigateToHomePage}
            />
          </Card>

          <div className={styles.buttonWrapper}>
            <div className={styles.button}>
              <Button
                sx={{ color: "black", display: "flex", gap: "10px" }}
                onClick={navigateToClientsPage}
              >
                <FileCopyIcon sx={{ color: "black", height: "auto" }} />
                КОМИНТЕНТИ
              </Button>
            </div>
            <div className={styles.button}>
              <Button
                sx={{ color: "black", display: "flex", gap: "10px" }}
                onClick={navigateToClientFormPage}
              >
                <FileCopyIcon sx={{ color: "black", height: "auto" }} />
                ДОДАДИ КОМИНТЕНТА
              </Button>
            </div>
            <div className={styles.button}>
              <Button
                sx={{ color: "black", display: "flex", gap: "10px" }}
                onClick={navigateToContoAccountsPage}
              >
                <FileCopyIcon sx={{ color: "black", height: "auto" }} />
                КОНТО
              </Button>
            </div>
            <div className={styles.button}>
              <Button
                sx={{ color: "black", display: "flex", gap: "10px" }}
                onClick={navigateToAddContoAccountPage}
              >
                <FileCopyIcon sx={{ color: "black", height: "auto" }} />
                ДОДАДИ КОНТО
              </Button>
            </div>
          </div>
          <div className={styles.profileContainer}>
            <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
              <Avatar alt="Profile" src="/static/images/avatar/2.jpg" />
            </IconButton>
            <Menu
              sx={{ mt: "45px" }}
              id="menu-appbar"
              anchorEl={anchorElUser}
              anchorOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              keepMounted
              transformOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              open={Boolean(anchorElUser)}
              onClose={handleCloseUserMenu}
            >
              <MenuItem onClick={navigateToClientFormPage}>
                <Typography textAlign="center">Профил</Typography>
              </MenuItem>
              <MenuItem onClick={handleSignOut}>
                <Typography textAlign="center">Одјава</Typography>
              </MenuItem>
            </Menu>
          </div>
        </>
      )}
      {isMobile && (
        <div className={styles.buttonWrapper}>
          <IconButton
            onClick={toggleMobileMenu}
            sx={{
              color: "black",
              alignSelf: "flex-start",
            }}
          >
            {openMenu ? <CloseIcon /> : <MenuIcon />}
          </IconButton>
          <div className={styles.profileContainer}>
            <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
              <Avatar alt="Profile" src="/static/images/avatar/2.jpg" />
            </IconButton>
            <Menu
              sx={{ mt: "45px" }}
              id="menu-appbar"
              anchorEl={anchorElUser}
              anchorOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              keepMounted
              transformOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              open={Boolean(anchorElUser)}
              onClose={handleCloseUserMenu}
            >
              <MenuItem onClick={navigateToUserProfile}>
                <Typography textAlign="center">Профил</Typography>
              </MenuItem>
              <MenuItem onClick={handleSignOut}>
                <Typography textAlign="center">Одјава</Typography>
              </MenuItem>
            </Menu>
          </div>
        </div>
      )}
      {isMobile && openMenu && (
        <div className={styles.mobileDivMenu}>
          <div className={styles.button}>
            <Button
              sx={{ color: "black", display: "flex", gap: "10px" }}
              onClick={navigateToHomePage}
            >
              <HomeIcon sx={{ color: "black", height: "auto" }} />
              Почетна
            </Button>
          </div>
          <div className={styles.button}>
            <Button
              sx={{ color: "black", display: "flex", gap: "10px" }}
              onClick={navigateToNeplateniPage}
            >
              <FileCopyIcon sx={{ color: "black", height: "auto" }} />
              Неплатени фактури
            </Button>
          </div>
          <div className={styles.button}>
            <Button
              sx={{ color: "black", display: "flex", gap: "10px" }}
              onClick={navigateToPayment}
            >
              <PaymentsIcon sx={{ color: "black", height: "auto" }} />
              Плаќања
            </Button>
          </div>
          <div className={styles.button}>
            <Button
              sx={{ color: "black", display: "flex", gap: "10px" }}
              onClick={navigateToHelpPage}
            >
              <CheckCircleIcon sx={{ color: "black", height: "auto" }} />
              Помош
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;
