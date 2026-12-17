# Didaktik-Durchgang 2026-12-15, Scherbe 13d (S139, Bemerkung „Vorteile und Grenzen
# additiver Modelle"): Die im Text genannte mgcv-Schreibweise läuft, und die
# Koeffizientenzahl folgt der Formel p(K-1)+1 (Voreinstellung K = 10 bei s()).
# Aufruf: Rscript scripts/verify/DID12/13d-mgcv.R   (geprüft mit mgcv 1.9-1)
suppressMessages(library(mgcv))
set.seed(1)
n <- 400
d <- data.frame(x1 = runif(n), x2 = runif(n))
d$y <- sin(6 * d$x1) + d$x2^2 + d$x1 * d$x2 + rnorm(n, sd = 0.2)
m_add <- gam(y ~ s(x1) + s(x2), data = d)
m_te <- gam(y ~ te(x1, x2), data = d)
stopifnot(
  length(coef(m_add)) == 2 * (10 - 1) + 1, # 19 = p(K-1)+1 mit p = 2, K = 10
  length(coef(m_te)) == 5^2                # te(): 5 je Rand, 25 Produkte (24 + Achsenabschnitt)
)
cat("13d-mgcv: alle Prüfungen bestanden.\n")
