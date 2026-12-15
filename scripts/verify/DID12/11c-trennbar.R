# Didaktik-Durchgang 2026-12-15, Scherbe 11c (S115, Vertiefung „Perfekt trennbare
# Daten in der logistischen Regression"): Verhalten von glm() bei Trennbarkeit.
# Aufruf: Rscript scripts/verify/DID12/11c-trennbar.R   (geprüft mit R 4.3.3)
mit_warnungen <- function(expr) {
  w <- character()
  wert <- withCallingHandlers(expr, warning = function(c) {
    w <<- c(w, conditionMessage(c)); invokeRestart("muffleWarning")
  })
  list(wert = wert, warnungen = w)
}

# (1) Die zwei Beobachtungen des Textes: glm() meldet Konvergenz bei beta = 23,6,
#     ohne jede Warnung.
x <- c(1, -1); y <- c(1, 0)
a <- mit_warnungen(glm(y ~ x - 1, family = binomial))
stopifnot(
  length(a$warnungen) == 0,
  isTRUE(a$wert$converged),
  abs(coef(a$wert) - 23.6) < 0.05
)

# (2) Vier trennbare Beobachtungen mit Achsenabschnitt: hier warnt R.
x <- c(-2, -1, 1, 2); y <- c(0, 0, 1, 1)
b <- mit_warnungen(glm(y ~ x, family = binomial))
stopifnot(
  "glm.fit: fitted probabilities numerically 0 or 1 occurred" %in% b$warnungen,
  coef(b$wert)[2] > 20
)

# (3) kmeans() hat das Argument nstart für mehrere Zufallsstarts, Voreinstellung 1.
stopifnot("nstart" %in% names(formals(kmeans)), formals(kmeans)$nstart == 1)

cat("11c-trennbar: beta =", format(coef(a$wert), digits = 4), "nach", a$wert$iter,
    "Iterationen, converged =", a$wert$converged, "; Warnung im zweiten Fall:",
    b$warnungen, "\n")
