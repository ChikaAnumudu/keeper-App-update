import React from "react";

const date = new Date();
const checkYear = date.getUTCFullYear();
const Footer = () => {
    return (
        <footer>
            <p>Copyright &copy;  {checkYear} </p>
        </footer>
    )
}

export default Footer;