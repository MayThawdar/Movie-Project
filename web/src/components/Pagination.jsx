function Pagination({ page, totalPages, setPage }) {
  // Only one page: nothing to show
  if (totalPages <= 1) return null

  function goTo(p) {
    setPage(p)
    // Jump back to the top so the new page starts from the beginning
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Page numbers to show: first, last, and 2 on each side of the current page
  const numbers = []
  for (let p = 1; p <= totalPages; p++) {
    if (p === 1 || p === totalPages || Math.abs(p - page) <= 2) {
      numbers.push(p)
    }
  }

  // Put "..." wherever numbers were skipped
  const items = []
  let last = 0
  for (const p of numbers) {
    if (p - last > 1) items.push(`gap${p}`)
    items.push(p)
    last = p
  }

  return (
    <div className="chips pagination">
      <button
        className="chip"
        disabled={page === 1}
        onClick={() => goTo(page - 1)}
      >
        ‹ Prev
      </button>

      {items.map((item) =>
        typeof item === 'string' ? (
          <span key={item} className="dots">...</span>
        ) : (
          <button
            key={item}
            className={item === page ? 'chip active' : 'chip'}
            onClick={() => goTo(item)}
          >
            {item}
          </button>
        )
      )}

      <button
        className="chip"
        disabled={page === totalPages}
        onClick={() => goTo(page + 1)}
      >
        Next ›
      </button>
    </div>
  )
}

export default Pagination