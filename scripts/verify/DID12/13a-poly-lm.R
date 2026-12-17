# Didaktik-Durchgang 2026-12-15, Scherbe 13a: S133.mdx, Absatz zu poly().
# lm(y ~ poly(x, 3)) und lm(y ~ x + I(x^2) + I(x^3)) liefern dieselbe
# angepasste Kurve mit verschiedenen Koeffizienten; cbind(1, poly(x, 3)) hat
# orthogonale Spalten der Längen sqrt(n), 1, 1, 1 und Konditionszahl sqrt(n).
set.seed(1)
n <- 12
x <- seq(0, 1, length = n)
y <- sin(2 * pi * x) + rnorm(n, sd = 0.1)
m1 <- lm(y ~ poly(x, 3))
m2 <- lm(y ~ x + I(x^2) + I(x^3))
stopifnot(max(abs(fitted(m1) - fitted(m2))) < 1e-10)
stopifnot(max(abs(coef(m1) - coef(m2))) > 1)
X <- cbind(1, poly(x, 3))
stopifnot(max(abs(crossprod(X) - diag(c(n, 1, 1, 1)))) < 1e-10)
stopifnot(abs(kappa(X, exact = TRUE) - sqrt(n)) < 1e-10)
cat("DID12/13a-poly-lm.R: alle Prüfungen bestanden.\n")
