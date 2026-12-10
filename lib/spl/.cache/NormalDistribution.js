_declareMethodList_3(["@RandomNumberGenerator"], "NormalDistribution", [[
  ["boxMullerTransform"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHUgPSBzZWxmLm5leHRSYW5kb21GbG9hdDsKCQlsZXQgdiA9IHNlbGYubmV4dFJhbmRvbUZsb2F0OwoJCWxldCByID0gKC0yLjAgKiB1LmxvZykuc3FydDsKCQlsZXQgeiA9IDIuMC5waSAqIHY7CgkJWwoJCQlyICogei5zaW4sCgkJCXIgKiB6LmNvcwoJCV0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _u = _nextRandomFloat_1(_self);
    let _v = _nextRandomFloat_1(_self);
    let _r = _sqrt_1(_asterisk_2(-2.0, _log_1(_u)));
    let _z = _asterisk_2(_pi_1(2.0), _v);
    return [_asterisk_2(_r, _sin_1(_z)), _asterisk_2(_r, _cos_1(_z))];
  }, ["self"]),
], [
  ["marsagliaPolarMethod"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHUgPSBuaWw7CgkJbGV0IHYgPSBuaWw7CgkJbGV0IHcgPSBuaWw7CgkJewoJCQl1IDo9IHNlbGYubmV4dFJhbmRvbUZsb2F0ICogMi4wIC0gMS4wOwoJCQl2IDo9IHNlbGYubmV4dFJhbmRvbUZsb2F0ICogMi4wIC0gMS4wOwoJCQl3IDo9ICh1ICogdSkgKyAodiAqIHYpOwoJCQl3ID49IDEuMAoJCX0ud2hpbGVUcnVlOwoJCVsKCQkJdSAqICgtMi4wICogdy5sb2cgLyB3KS5zcXJ0LAoJCQl2ICogKC0yLjAgKiB3LmxvZyAvIHcpLnNxcnQKCQldCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _u = null;
    let _v = null;
    let _w = null;
    _whileTrue_1(sl.annotateFunction(function () {
      /* Statements */
      _u = _hyphenMinus_2(_asterisk_2(_nextRandomFloat_1(_self), 2.0), 1.0);
      _v = _hyphenMinus_2(_asterisk_2(_nextRandomFloat_1(_self), 2.0), 1.0);
      _w = _plusSign_2(_asterisk_2(_u, _u), _asterisk_2(_v, _v));
      return _greaterThanSignEqualsSign_2(_w, 1.0);
    }, []));
    return [
      _asterisk_2(_u, _sqrt_1(_solidus_2(_asterisk_2(-2.0, _log_1(_w)), _w))),
      _asterisk_2(_v, _sqrt_1(_solidus_2(_asterisk_2(-2.0, _log_1(_w)), _w))),
    ];
  }, ["self"]),
], [
  ["normalDistribution"],
  ["self", "mu", "sigma"],
  "eyA6c2VsZiA6bXUgOnNpZ21hIHwKCQkvKiBCb3gtTXVsbGVyICovCgkJbGV0IHUgPSBzZWxmLm5leHRSYW5kb21GbG9hdDsKCQlsZXQgdiA9IHNlbGYubmV4dFJhbmRvbUZsb2F0OwoJCWxldCB4ID0gKC0yLjAgKiB1LmxvZykuc3FydCAqICgyLjAucGkgKiB2KS5zaW47CgkJKHggKiBzaWdtYSkgKyBtdQoJfQ==",
  sl.annotateFunction(function (_self, _mu, _sigma) {
    /* Statements */
    let _u = _nextRandomFloat_1(_self);
    let _v = _nextRandomFloat_1(_self);
    let _x = _asterisk_2(
      _sqrt_1(_asterisk_2(-2.0, _log_1(_u))),
      _sin_1(_asterisk_2(_pi_1(2.0), _v)),
    );
    return _plusSign_2(_asterisk_2(_x, _sigma), _mu);
  }, ["self", "mu", "sigma"]),
]]);
_declareType_6(
  "NormalDistribution",
  false,
  "NormalDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["mu", "sigma"],
  null,
);
_declareMethodList_3(["NormalDistribution"], "NormalDistribution", [[
  ["cdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG11ID0gc2VsZi5tdTsKCQlsZXQgc2lnbWEgPSBzZWxmLnNpZ21hOwoJCXsgOnggfAoJCQkwLjUgKiAoKG11IC0geCkgLyAoMi4wLnNxcnQgKiBzaWdtYSkpLmVyZmMKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _mu = _mu_1(_self);
    let _sigma = _sigma_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _asterisk_2(
        0.5,
        _erfc_1(
          _solidus_2(
            _hyphenMinus_2(_mu, _x),
            _asterisk_2(_sqrt_1(2.0), _sigma),
          ),
        ),
      );
    }, ["x"]);
  }, ["self"]),
], [
  ["inverseCdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG11ID0gc2VsZi5tdTsKCQlsZXQgc2lnbWEgPSBzZWxmLnNpZ21hOwoJCXsgOnAgfAoJCQkocCA+PSAwICYgeyBwIDw9IDEgfSkuaWYgewoJCQkJLyogbXUgLSAoMi5zcXJ0ICogc2lnbWEgKiAoMiAqIHApLmludmVyc2VFcmZjKSAqLwoJCQkJbXUgKyAocC5zdGFuZGFyZE5vcm1hbERpc3RyaWJ1dGlvbkludmVyc2VDZGYgKiBzaWdtYSkKCQkJfSB7CgkJCQlzZWxmLmVycm9yKCdpbnZlcnNlQ2RmJykKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _mu = _mu_1(_self);
    let _sigma = _sigma_1(_self);
    return sl.annotateFunction(function (_p) {
      /* Statements */
      return _if_3(
        _ampersand_2(
          _greaterThanSignEqualsSign_2(_p, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_p, 1n);
          }, []),
        ),
        sl.annotateFunction(function () {
          /* Statements */
          return _plusSign_2(
            _mu,
            _asterisk_2(_standardNormalDistributionInverseCdf_1(_p), _sigma),
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _error_2(_self, "inverseCdf");
        }, []),
      );
    }, ["p"]);
  }, ["self"]),
], [
  ["inverseSurvivalFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG11ID0gc2VsZi5tdTsKCQlsZXQgc2lnbWEgPSBzZWxmLnNpZ21hOwoJCXsgOnAgfAoJCQkocCA+IDAgJiB7IHAgPCAxIH0pLmlmIHsKCQkJCW11ICsgKDIuc3FydCAqIHNpZ21hICogKDIgKiBwKS5pbnZlcnNlRXJmYykKCQkJfSB7CgkJCQkocCA8PSAwKS5pZiB7CgkJCQkJSW5maW5pdHkKCQkJCX0gewoJCQkJCS1JbmZpbml0eQoJCQkJfQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _mu = _mu_1(_self);
    let _sigma = _sigma_1(_self);
    return sl.annotateFunction(function (_p) {
      /* Statements */
      return _if_3(
        _ampersand_2(
          _greaterThanSign_2(_p, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSign_2(_p, 1n);
          }, []),
        ),
        sl.annotateFunction(function () {
          /* Statements */
          return _plusSign_2(
            _mu,
            _asterisk_2(
              _asterisk_2(_sqrt_1(2n), _sigma),
              _inverseErfc_1(_asterisk_2(2n, _p)),
            ),
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _lessThanSignEqualsSign_2(_p, 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return Infinity;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return -Infinity;
            }, []),
          );
        }, []),
      );
    }, ["p"]);
  }, ["self"]),
], [
  ["mean"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tdQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _mu_1(_self);
  }, ["self"]),
], [
  ["pdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG11ID0gc2VsZi5tdTsKCQlsZXQgc2lnbWEgPSBzZWxmLnNpZ21hOwoJCWxldCBkID0gc2lnbWEgKiAyLnBpLnNxcnQ7CgkJeyA6eCB8CgkJCSgtMC41ICogKCh4IC0gbXUpIC8gc2lnbWEpLnNxdWFyZSkuZXhwIC8gZAoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _mu = _mu_1(_self);
    let _sigma = _sigma_1(_self);
    let _d = _asterisk_2(_sigma, _sqrt_1(_pi_1(2n)));
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _solidus_2(
        _exp_1(
          _asterisk_2(
            -0.5,
            _square_1(_solidus_2(_hyphenMinus_2(_x, _mu), _sigma)),
          ),
        ),
        _d,
      );
    }, ["x"]);
  }, ["self"]),
], [
  ["quantileFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG11ID0gc2VsZi5tdTsKCQlsZXQgc2lnbWEgPSBzZWxmLnNpZ21hOwoJCWxldCBhID0gMi5zcXJ0OwoJCXsgOnEgfAoJCQltdSAtIChhICogc2lnbWEgKiAoMiAqIHEpLmludmVyc2VFcmZjKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _mu = _mu_1(_self);
    let _sigma = _sigma_1(_self);
    let _a = _sqrt_1(2n);
    return sl.annotateFunction(function (_q) {
      /* Statements */
      return _hyphenMinus_2(
        _mu,
        _asterisk_2(
          _asterisk_2(_a, _sigma),
          _inverseErfc_1(_asterisk_2(2n, _q)),
        ),
      );
    }, ["q"]);
  }, ["self"]),
], [
  ["randomVariate"],
  ["self", "rng", "shape"],
  "eyA6c2VsZiA6cm5nIDpzaGFwZSB8CgkJbGV0IG11ID0gc2VsZi5tdTsKCQlsZXQgc2lnbWEgPSBzZWxmLnNpZ21hOwoJCXsKCQkJcm5nLm5vcm1hbERpc3RyaWJ1dGlvbihtdSwgc2lnbWEpCgkJfSAhIHNoYXBlCgl9",
  sl.annotateFunction(function (_self, _rng, _shape) {
    /* Statements */
    let _mu = _mu_1(_self);
    let _sigma = _sigma_1(_self);
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _normalDistribution_3(_rng, _mu, _sigma);
      }, []),
      _shape,
    );
  }, ["self", "rng", "shape"]),
], [
  ["standardDeviation"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaWdtYQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sigma_1(_self);
  }, ["self"]),
], [
  ["survivalFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG11ID0gc2VsZi5tdTsKCQlsZXQgc2lnbWEgPSBzZWxmLnNpZ21hOwoJCXsgOnggfAoJCQkwLjUgKiAoKHggLSBtdSkgLyAoMi5zcXJ0ICogc2lnbWEpKS5lcmZjCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _mu = _mu_1(_self);
    let _sigma = _sigma_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _asterisk_2(
        0.5,
        _erfc_1(
          _solidus_2(_hyphenMinus_2(_x, _mu), _asterisk_2(_sqrt_1(2n), _sigma)),
        ),
      );
    }, ["x"]);
  }, ["self"]),
], [
  ["variance"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaWdtYS5zcXVhcmUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _square_1(_sigma_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(
  ["Float", "Fraction", "Integer", "Symbol"],
  "NormalDistribution",
  [[
    ["NormalDistribution"],
    ["mu", "sigma"],
    "eyA6bXUgOnNpZ21hIHwKCQluZXdOb3JtYWxEaXN0cmlidXRpb24oKS5pbml0aWFsaXplU2xvdHMobXUsIHNpZ21hKQoJfQ==",
    sl.annotateFunction(function (_mu, _sigma) {
      /* Statements */
      return _initializeSlots_3(_newNormalDistribution_0(), _mu, _sigma);
    }, ["mu", "sigma"]),
  ], [
    ["standardNormalDistributionInverseCdf"],
    ["self"],
    "eyA6c2VsZiB8CgkJbGV0IHJhdEV2YWwgPSB7IDphIDpiIDp4IHwKCQkJbGV0IHUgPSBhLmxhc3Q7CgkJCWxldCB2ID0gYi5sYXN0OwoJCQkoYS5zaXplIC0gMSkuZG93blRvRG8oMSkgeyA6aSB8CgkJCQl1IDo9ICh4ICogdSkgKyBhW2ldCgkJCX07CgkJCShiLnNpemUgLSAxKS5kb3duVG9EbygxKSB7IDppIHwKCQkJCXYgOj0gKHggKiB2KSArIGJbaV0KCQkJfTsKCQkJdSAvIHYKCQl9OwoJCWxldCBzbWFsbCA9IHsgOnEgfAoJCQlsZXQgYSA9IFsKCQkJCTMuMzg3MTMyODcyNzk2MzY2NjA4LCAxMzMuMTQxNjY3ODkxNzg0Mzc3NDUsCgkJCQkxOTcxLjU5MDk1MDMwNjU1MTQ0MjcsIDEzNzMxLjY5Mzc2NTUwOTQ2MTEyNSwKCQkJCTQ1OTIxLjk1MzkzMTU0OTg3MTQ1NywgNjcyNjUuNzcwOTI3MDA4NzAwODUzLAoJCQkJMzM0MzAuNTc1NTgzNTg4MTI4MTA1LCAyNTA5LjA4MDkyODczMDEyMjY3MjcKCQkJXTsKCQkJbGV0IGIgPSBbCgkJCQkxLjAsIDQyLjMxMzMzMDcwMTYwMDkxMTI1MiwKCQkJCTY4Ny4xODcwMDc0OTIwNTc5MDgzLCA1Mzk0LjE5NjAyMTQyNDc1MTEwNzcsCgkJCQkyMTIxMy43OTQzMDE1ODY1OTU4NjcsIDM5MzA3Ljg5NTgwMDA5MjcxMDYxLAoJCQkJMjg3MjkuMDg1NzM1NzIxOTQyNjc0LCA1MjI2LjQ5NTI3ODg1Mjg1NDU2MQoJCQldOwoJCQlsZXQgciA9IDAuMTgwNjI1IC0gKHEgKiBxKTsKCQkJbGV0IHggPSBxICogcmF0RXZhbChhLCBiLCByKTsKCQkJeAoJCX07CgkJbGV0IGludGVybWVkaWF0ZSA9IHsgOnIgfAoJCQlsZXQgYSA9IFsKCQkJCTEuNDIzNDM3MTEwNzQ5NjgzNTc3MzQsIDQuNjMwMzM3ODQ2MTU2NTQ1Mjk1OSwKCQkJCTUuNzY5NDk3MjIxNDYwNjkxNDA1NSwgMy42NDc4NDgzMjQ3NjMyMDQ2MDUwNCwKCQkJCTEuMjcwNDU4MjUyNDUyMzY4MzgyNTgsIDAuMjQxNzgwNzI1MTc3NDUwNjExNzcsCgkJCQkwLjAyMjcyMzg0NDk4OTI2OTE4NDU4MzMsIDcuNzQ1NDUwMTQyNzgzNDE0MDc2NEUtNAoJCQldOwoJCQlsZXQgYiA9IFsgMS4wLCAyLjA1MzE5MTYyNjYzNzc1ODgyMTg3LAoJCQkJMS42NzYzODQ4MzAxODM4MDM4NDk0LCAwLjY4OTc2NzMzNDk4NTEwMDAwNDU1LAoJCQkJMC4xNDgxMDM5NzY0Mjc0ODAwNzQ1OSwgMC4wMTUxOTg2NjY1NjM2MTY0NTcxOTY2LAoJCQkJNS40NzU5MzgwODQ5OTUzNDQ5NDZFLTQsIDEuMDUwNzUwMDcxNjQ0NDE2ODQzMjRFLTkKCQkJXTsKCQkJbGV0IHggPSByYXRFdmFsKGEsIGIsIHIgLSAxLjYpOwoJCQl4CgkJfTsKCQlsZXQgdGFpbCA9IHsgOnIgfAoJCQlsZXQgYSA9IFsgNi42NTc5MDQ2NDM1MDExMDM3NzcyLCA1LjQ2Mzc4NDkxMTE2NDExNDM2OTksCgkJCQkxLjc4NDgyNjUzOTkxNzI5MTMzNTgsIDAuMjk2NTYwNTcxODI4NTA0ODkxMjMsCgkJCQkwLjAyNjUzMjE4OTUyNjU3NjEyMzA5MywgMC4wMDEyNDI2NjA5NDczODgwNzg0Mzg2LAoJCQkJMi43MTE1NTU1Njg3NDM0ODc1NzgxNUUtNSwgMi4wMTAzMzQzOTkyOTIyODgxMzI2NUUtNwoJCQldOwoJCQlsZXQgYiA9IFsgMS4wLCAwLjU5OTgzMjIwNjU1NTg4NzkzNzY5LAoJCQkJMC4xMzY5Mjk4ODA5MjI3MzU4MDUzMSwgMC4wMTQ4NzUzNjEyOTA4NTA2MTQ4NTI1LAoJCQkJNy44Njg2OTEzMTE0NTYxMzI1OTFFLTQsIDEuODQ2MzE4MzE3NTEwMDU0NjgxOEUtNSwKCQkJCTEuNDIxNTExNzU4MzE2NDQ1ODg4N0UtNywgMi4wNDQyNjMxMDMzODk5Mzk3ODU2NEUtMTUKCQkJXTsKCQkJbGV0IHggPSByYXRFdmFsKGEsIGIsIHIgLSA1LjApOwoJCQl4CgkJfTsKCQlsZXQgcCA9IHNlbGY7CgkJbGV0IGRQID0gcCAtIDAuNTsKCQkocCA9IDEpLmlmIHsKCQkJSW5maW5pdHkKCQl9IHsKCQkJKHAgPSAwKS5pZiB7CgkJCQktSW5maW5pdHkKCQkJfSB7CgkJCQkoZFAuYWJzIDw9IDAuNDI1KS5pZiB7CgkJCQkJc21hbGwoZFApCgkJCQl9IHsKCQkJCQlsZXQgcHAgPSAocCA8IDAuNSkuaWYgeyBwIH0geyAxIC0gcCB9OwoJCQkJCWxldCByID0gcHAubG9nLi0uc3FydDsKCQkJCQlsZXQgeCA9IChyIDw9IDUuMCkuaWYgewoJCQkJCQlpbnRlcm1lZGlhdGUocikKCQkJCQl9IHsKCQkJCQkJdGFpbChyKQoJCQkJCX07CgkJCQkJKHAgPCAwLjUpLmlmIHsKCQkJCQkJeC4tCgkJCQkJfSB7CgkJCQkJCXgKCQkJCQl9CgkJCQl9CgkJCX0KCQl9Cgl9",
    sl.annotateFunction(function (_self) {
      /* Statements */
      let _ratEval_3 = sl.annotateFunction(function (_a, _b, _x) {
        /* Statements */
        let _u = _last_1(_a);
        let _v = _last_1(_b);
        _downToDo_3(
          _hyphenMinus_2(_size_1(_a), 1n),
          1n,
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _u = _plusSign_2(_asterisk_2(_x, _u), _at_2(_a, _i));
          }, ["i"]),
        );
        _downToDo_3(
          _hyphenMinus_2(_size_1(_b), 1n),
          1n,
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _v = _plusSign_2(_asterisk_2(_x, _v), _at_2(_b, _i));
          }, ["i"]),
        );
        return _solidus_2(_u, _v);
      }, ["a", "b", "x"]);
      sl.splArityCheck(_ratEval_3, 3, "Initializer: _ratEval_3");
      let _small_1 = sl.annotateFunction(function (_q) {
        /* Statements */
        let _a = [
          3.387132872796366608,
          133.14166789178437745,
          1971.5909503065514427,
          13731.693765509461125,
          45921.953931549871457,
          67265.770927008700853,
          33430.575583588128105,
          2509.0809287301226727,
        ];
        let _b = [
          1.0,
          42.313330701600911252,
          687.1870074920579083,
          5394.1960214247511077,
          21213.794301586595867,
          39307.89580009271061,
          28729.085735721942674,
          5226.495278852854561,
        ];
        let _r = _hyphenMinus_2(0.180625, _asterisk_2(_q, _q));
        let _x = _asterisk_2(_q, _ratEval_3(_a, _b, _r));
        return _x;
      }, ["q"]);
      sl.splArityCheck(_small_1, 1, "Initializer: _small_1");
      let _intermediate_1 = sl.annotateFunction(function (_r) {
        /* Statements */
        let _a = [
          1.42343711074968357734,
          4.6303378461565452959,
          5.7694972214606914055,
          3.64784832476320460504,
          1.27045825245236838258,
          0.24178072517745061177,
          0.0227238449892691845833,
          _times_2(7.7454501427834140764, _power_2(10.0, -4.0)),
        ];
        let _b = [
          1.0,
          2.05319162663775882187,
          1.6763848301838038494,
          0.68976733498510000455,
          0.14810397642748007459,
          0.0151986665636164571966,
          _times_2(5.475938084995344946, _power_2(10.0, -4.0)),
          _times_2(1.05075007164441684324, _power_2(10.0, -9.0)),
        ];
        let _x = _ratEval_3(_a, _b, _hyphenMinus_2(_r, 1.6));
        return _x;
      }, ["r"]);
      sl.splArityCheck(_intermediate_1, 1, "Initializer: _intermediate_1");
      let _tail_1 = sl.annotateFunction(function (_r) {
        /* Statements */
        let _a = [
          6.6579046435011037772,
          5.4637849111641143699,
          1.7848265399172913358,
          0.29656057182850489123,
          0.026532189526576123093,
          0.0012426609473880784386,
          _times_2(2.71155556874348757815, _power_2(10.0, -5.0)),
          _times_2(2.01033439929228813265, _power_2(10.0, -7.0)),
        ];
        let _b = [
          1.0,
          0.59983220655588793769,
          0.13692988092273580531,
          0.0148753612908506148525,
          _times_2(7.868691311456132591, _power_2(10.0, -4.0)),
          _times_2(1.8463183175100546818, _power_2(10.0, -5.0)),
          _times_2(1.4215117583164458887, _power_2(10.0, -7.0)),
          _times_2(2.04426310338993978564, _power_2(10.0, -15.0)),
        ];
        let _x = _ratEval_3(_a, _b, _hyphenMinus_2(_r, 5.0));
        return _x;
      }, ["r"]);
      sl.splArityCheck(_tail_1, 1, "Initializer: _tail_1");
      let _p = _self;
      let _dP = _hyphenMinus_2(_p, 0.5);
      return _if_3(
        _equalsSign_2(_p, 1n),
        sl.annotateFunction(function () {
          /* Statements */
          return Infinity;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _equalsSign_2(_p, 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return -Infinity;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _if_3(
                _lessThanSignEqualsSign_2(_abs_1(_dP), 0.425),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _small_1(_dP);
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  let _pp = _if_3(
                    _lessThanSign_2(_p, 0.5),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _p;
                    }, []),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _hyphenMinus_2(1n, _p);
                    }, []),
                  );
                  let _r = _sqrt_1(_hyphenMinus_1(_log_1(_pp)));
                  let _x = _if_3(
                    _lessThanSignEqualsSign_2(_r, 5.0),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _intermediate_1(_r);
                    }, []),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _tail_1(_r);
                    }, []),
                  );
                  return _if_3(
                    _lessThanSign_2(_p, 0.5),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _hyphenMinus_1(_x);
                    }, []),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _x;
                    }, []),
                  );
                }, []),
              );
            }, []),
          );
        }, []),
      );
    }, ["self"]),
  ]],
);
