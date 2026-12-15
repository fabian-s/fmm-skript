# Didaktik-Durchgang 2026-12-15, Scherbe 13b (S134): Nachweis der Aussagen über
# splines::bs() und splines::splineDesign() (Bericht: reviews/didaktik-2026-12-15/13b.md).
# Aufruf: Rscript scripts/verify/DID12/13b-bs-splineDesign.R
f <- function(x) sin(2 * pi * x); x <- seq(0, 1, length = 10)
y <- f(x)
B <- splines::bs(x, df = 10, degree = 3, intercept = TRUE)
q <- 3; inner <- attr(B, "knots"); m <- length(inner) + 1
stopifnot(
  all(dim(B) == c(10, 10)), ncol(B) == m + q,        # df = m + q
  isTRUE(all.equal(rowSums(B), rep(1, 10))),          # Zerlegung der Eins
  max(abs(B %*% solve(B, y) - y)) < 1e-12)
# ohne intercept = TRUE fehlt genau die erste Basisfunktion
B9 <- splines::bs(x, knots = inner, degree = 3)
stopifnot(ncol(B9) == m + q - 1, max(abs(B9 - B[, -1])) < 1e-14)
# mit Achsenabschnitt wäre die volle Basis kollinear
stopifnot(qr(cbind(1, B))$rank == 10, qr(cbind(1, B9))$rank == 10)
# splineDesign: volle Knotenfolge tau (m + 2q + 1 Knoten) und ord = q + 1
tau <- c(rep(0, q + 1), inner, rep(1, q + 1))
D <- splines::splineDesign(tau, x, ord = q + 1)
stopifnot(length(tau) == m + 2 * q + 1, max(abs(D - B)) < 1e-14)
cat("13b-bs-splineDesign: alle Prüfungen bestanden.\n")
