_declareMethodList_3(["@RandomNumberGenerator"], "BinomialDistribution", [[
  ["binomialDistribution"],
  ["self", "n", "p"],
  "eyA6c2VsZiA6biA6cCB8CgkJbGV0IGFuc3dlciA9IDBMOwoJCW4udGltZXNSZXBlYXQgewoJCQlsZXQgdSA9IHNlbGYubmV4dFJhbmRvbUZsb2F0OwoJCQkodSA8IHApLmlmVHJ1ZSB7CgkJCQlhbnN3ZXIgOj0gYW5zd2VyICsgMUwKCQkJfQoJCX07CgkJYW5zd2VyCgl9",
  function (_self, _n, _p) {
    let _answer = 0n;
    _timesRepeat_2(_n, function () {
      let _u = _nextRandomFloat_1(_self);
      return _ifTrue_2(_lessThanSign_2(_u, _p), function () {
        return _answer = _plusSign_2(_answer, 1n);
      });
    });
    return _answer;
  },
]]);
_declareType_6(
  "BinomialDistribution",
  false,
  "BinomialDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["n", "p"],
  null,
);
_declareMethodList_3(["BinomialDistribution"], "BinomialDistribution", [[
  ["cdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLm47CgkJbGV0IHAgPSBzZWxmLnA7CgkJeyA6ayB8CgkJCTAuMC50byhrKS5jb2xsZWN0IHsgOmkgfAoJCQkJbi5iaW5vbWlhbChpKSAqIChwIF4gaSkgKiAoKDEuMCAtIHApIF4gKG4gLSBpKSkKCQkJfS5zdW0KCQl9Cgl9",
  function (_self) {
    let _n = _n_1(_self);
    let _p = _p_1(_self);
    return function (_k) {
      return _sum_1(_collect_2(_to_2(0.0, _k), function (_i) {
        return _asterisk_2(
          _asterisk_2(_binomial_2(_n, _i), _circumflexAccent_2(_p, _i)),
          _circumflexAccent_2(_hyphenMinus_2(1.0, _p), _hyphenMinus_2(_n, _i)),
        );
      }));
    };
  },
], [
  ["kurtosis"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLm47CgkJbGV0IHAgPSBzZWxmLnA7CgkJMS4wIC0gKDYuMCAvIG4pICsgKDEuMCAvIChuICogcCAqICgxLjAgLSBwKSkpCgl9",
  function (_self) {
    let _n = _n_1(_self);
    let _p = _p_1(_self);
    return _plusSign_2(
      _hyphenMinus_2(1.0, _solidus_2(6.0, _n)),
      _solidus_2(
        1.0,
        _asterisk_2(_asterisk_2(_n, _p), _hyphenMinus_2(1.0, _p)),
      ),
    );
  },
], [
  ["mean"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5uICogc2VsZi5wCgl9",
  function (_self) {
    return _asterisk_2(_n_1(_self), _p_1(_self));
  },
], [
  ["pdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLm47CgkJbGV0IHAgPSBzZWxmLnA7CgkJeyA6ayB8CgkJCW4uYmlub21pYWwoaykgKiAocCBeIGspICogKCgxLjAgLSBwKSBeIChuIC0gaykpCgkJfQoJfQ==",
  function (_self) {
    let _n = _n_1(_self);
    let _p = _p_1(_self);
    return function (_k) {
      return _asterisk_2(
        _asterisk_2(_binomial_2(_n, _k), _circumflexAccent_2(_p, _k)),
        _circumflexAccent_2(_hyphenMinus_2(1.0, _p), _hyphenMinus_2(_n, _k)),
      );
    };
  },
], [
  ["randomVariate"],
  ["self", "rng", "shape"],
  "eyA6c2VsZiA6cm5nIDpzaGFwZSB8CgkJbGV0IG4gPSBzZWxmLm47CgkJbGV0IHAgPSBzZWxmLnA7CgkJewoJCQlybmcuYmlub21pYWxEaXN0cmlidXRpb24obiwgcCkKCQl9ICEgc2hhcGUKCX0=",
  function (_self, _rng, _shape) {
    let _n = _n_1(_self);
    let _p = _p_1(_self);
    return _exclamationMark_2(function () {
      return _binomialDistribution_3(_rng, _n, _p);
    }, _shape);
  },
], [
  ["skewness"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLm47CgkJbGV0IHAgPSBzZWxmLnA7CgkJKDEuMCAtICgyLjAgKiBwKSkgLyAobiAqICgxLjAgLSBwKSAqIHApLnNxcnQKCX0=",
  function (_self) {
    let _n = _n_1(_self);
    let _p = _p_1(_self);
    return _solidus_2(
      _hyphenMinus_2(1.0, _asterisk_2(2.0, _p)),
      _sqrt_1(_asterisk_2(_asterisk_2(_n, _hyphenMinus_2(1.0, _p)), _p)),
    );
  },
], [
  ["standardDeviation"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYubiAqIHNlbGYucCAqICgxLjAgLSBzZWxmLnApKS5zcXJ0Cgl9",
  function (_self) {
    return _sqrt_1(
      _asterisk_2(
        _asterisk_2(_n_1(_self), _p_1(_self)),
        _hyphenMinus_2(1.0, _p_1(_self)),
      ),
    );
  },
]]);
_declareMethodList_3(["Integer", "Symbol"], "BinomialDistribution", [[
  ["BinomialDistribution"],
  ["n", "p"],
  "eyA6biA6cCB8CgkJbmV3Qmlub21pYWxEaXN0cmlidXRpb24oKS5pbml0aWFsaXplU2xvdHMobiwgcCkKCX0=",
  function (_n, _p) {
    return _initializeSlots_3(_newBinomialDistribution_0(), _n, _p);
  },
]]);
