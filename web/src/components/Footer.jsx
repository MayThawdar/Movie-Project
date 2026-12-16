function Footer() {
  return (
    <footer className="footer">
      {/* Official TMDB logo from the public folder */}
      <img className="footer-logo" src="/tmdb-logo.svg" alt="TMDB" />
      <p>
        This website uses TMDB and the TMDB APIs but is not endorsed,
        certified, or otherwise approved by TMDB.
      </p>
    </footer>
  )
}

export default Footer
