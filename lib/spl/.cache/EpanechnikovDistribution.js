_declareType_6(
  "EpanechnikovDistribution",
  false,
  "EpanechnikovDistribution",
  ["@Object"],
  ["c"],
  null,
);
_declareMethodList_3(["EpanechnikovDistribution"], "EpanechnikovDistribution", [
  [
    ["cdf"],
    ["self"],
    "eyA6c2VsZiB8CgkJbGV0IGMgPSBzZWxmLmM7CgkJbGV0IG0gPSAzIC8gKDQgKiBjKTsKCQl7IDp4IHwKCQkJbGV0IHkgPSB4LmNsaXAoMCAtIGMsIGMpOwoJCQkwLjUgKyAobSAqIHkpIC0gKCh5IF4gMykgLyAoNCAqIChjIF4gMykpKQoJCX0KCX0=",
    function (_self) {
      let _c = _c_1(_self);
      let _m = _solidus_2(3n, _asterisk_2(4n, _c));
      return function (_x) {
        let _y = _clip_3(_x, _hyphenMinus_2(0n, _c), _c);
        return _hyphenMinus_2(
          _plusSign_2(0.5, _asterisk_2(_m, _y)),
          _solidus_2(
            _circumflexAccent_2(_y, 3n),
            _asterisk_2(4n, _circumflexAccent_2(_c, 3n)),
          ),
        );
      };
    },
  ],
  [["mean"], ["self"], "eyA6c2VsZiB8CgkJMAoJfQ==", function (_self) {
    return 0n;
  }],
  [["median"], ["self"], "eyA6c2VsZiB8CgkJMAoJfQ==", function (_self) {
    return 0n;
  }],
  [
    ["pdf"],
    ["self"],
    "eyA6c2VsZiB8CgkJbGV0IGMgPSBzZWxmLmM7CgkJbGV0IG0gPSAzIC8gKDQgKiBjKTsKCQl7IDp4IHwKCQkJbSAqIG1heCgwLCAxIC0gKCh4IC8gYykgXiAyKSkKCQl9Cgl9",
    function (_self) {
      let _c = _c_1(_self);
      let _m = _solidus_2(3n, _asterisk_2(4n, _c));
      return function (_x) {
        return _asterisk_2(
          _m,
          _max_2(
            0n,
            _hyphenMinus_2(1n, _circumflexAccent_2(_solidus_2(_x, _c), 2n)),
          ),
        );
      };
    },
  ],
  [["skewness"], ["self"], "eyA6c2VsZiB8CgkJMAoJfQ==", function (_self) {
    return 0n;
  }],
  [
    ["support"],
    ["self"],
    "eyA6c2VsZiB8CgkJbGV0IGMgPSBzZWxmLmM7CgkJSW50ZXJ2YWwoYy5uZWdhdGUsIGMpCgl9",
    function (_self) {
      let _c = _c_1(_self);
      return _Interval_2(_negate_1(_c), _c);
    },
  ],
  [
    ["variance"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5jLnNxdWFyZSAvIDUKCX0=",
    function (_self) {
      return _solidus_2(_square_1(_c_1(_self)), 5n);
    },
  ],
]);
_declareMethodList_3(["Float"], "EpanechnikovDistribution", [[
  ["EpanechnikovDistribution"],
  ["c"],
  "eyA6YyB8CgkJbmV3RXBhbmVjaG5pa292RGlzdHJpYnV0aW9uKCkuaW5pdGlhbGl6ZVNsb3RzKGMpCgl9",
  function (_c) {
    return _initializeSlots_2(_newEpanechnikovDistribution_0(), _c);
  },
]]);
