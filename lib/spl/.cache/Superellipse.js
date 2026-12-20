_declareType_6(
  "Superellipse",
  false,
  "Superellipse",
  ["@Object", "@Equal", "@Geometry"],
  ["center", "a", "b", "n"],
  "List",
);
_declareMethodList_3(["Superellipse"], "Superellipse", [[
  ["area"],
  ["self"],
  "eyA6c2VsZiB8CgkJNCAqIHNlbGYuYSAqIHNlbGYuYiAqICgoKDEgKyAoMSAvIHNlbGYubikpLmdhbW1hIF4gMikgLyAoMSArICgyIC8gc2VsZi5uKSkuZ2FtbWEpCgl9",
  function (_self) {
    return _asterisk_2(
      _asterisk_2(_asterisk_2(4n, _a_1(_self)), _b_1(_self)),
      _solidus_2(
        _circumflexAccent_2(
          _gamma_1(_plusSign_2(1n, _solidus_2(1n, _n_1(_self)))),
          2n,
        ),
        _gamma_1(_plusSign_2(1n, _solidus_2(2n, _n_1(_self)))),
      ),
    );
  },
], [
  ["at"],
  ["self", "theta"],
  "eyA6c2VsZiA6dGhldGEgfAoJCWxldCBmLzEgPSBzdXBlcmVsbGlwc2VDdXJ2ZShzZWxmLmEsIHNlbGYuYiwgc2VsZi5uKTsKCQlmKHRoZXRhKSArIHNlbGYuY2VudGVyCgl9",
  function (_self, _theta) {
    let _f_1 = _superellipseCurve_3(_a_1(_self), _b_1(_self), _n_1(_self));
    sl.splArityCheck(
      _f_1,
      1,
      "Initializer: _f_1",
    );
    return _plusSign_2(_f_1(_theta), _center_1(_self));
  },
], [
  ["atAll"],
  ["self", "theta"],
  "eyA6c2VsZiA6dGhldGEgfAoJCXRoZXRhLmNvbGxlY3QoCgkJCXN1cGVyZWxsaXBzZUN1cnZlKHNlbGYuYSwgc2VsZi5iLCBzZWxmLm4pCgkJKSArIFtzZWxmLmNlbnRlcl0KCX0=",
  function (_self, _theta) {
    return _plusSign_2(
      _collect_2(
        _theta,
        _superellipseCurve_3(_a_1(_self), _b_1(_self), _n_1(_self)),
      ),
      [_center_1(_self)],
    );
  },
], [
  ["discretize"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLmF0QWxsKAoJCQkoMCAtLSAyLnBpKS5zdWJkaXZpZGUoYW5JbnRlZ2VyKQoJCSkKCX0=",
  function (_self, _anInteger) {
    return _atAll_2(
      _self,
      _subdivide_2(_hyphenMinusHyphenMinus_2(0n, _pi_1(2n)), _anInteger),
    );
  },
]]);
_declareMethodList_3(["List"], "Superellipse", [[
  ["Superellipse"],
  ["center", "a", "b", "n"],
  "eyA6Y2VudGVyIDphIDpiIDpuIHwKCQl1bmNoZWNrZWRTdXBlcmVsbGlwc2UoY2VudGVyLCBhLCBiLCBuKQoJfQ==",
  function (_center, _a, _b, _n) {
    return _uncheckedSuperellipse_4(_center, _a, _b, _n);
  },
]]);
