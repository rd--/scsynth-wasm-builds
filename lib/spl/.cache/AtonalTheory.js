/*  Requires: LibraryItem  */

_declareMethodList_3(["List"], "AtonalTheory", [[
  ["forteIntervalVector"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHQgPSBzZWxmLnR1cGxlcygyKS5zZWxlY3QgeyA6eCB8CgkJCXhbMV0gPCB4WzJdCgkJfTsKCQlsZXQgbSA9IHQuY29sbGVjdCB7IDp4IHwKCQkJbGV0IGkgPSB4WzJdIC0geFsxXTsKCQkJKGkgPiA2KS5pZiB7IDEyIC0gaSB9IHsgaSB9CgkJfS5NdWx0aXNldCg9PSk7CgkJWzEgLi4gNl0uY29sbGVjdCB7IDp4IHwKCQkJbS5vY2N1cnJlbmNlc09mKHgpCgkJfQoJfQ==",
  function (_self) {
    let _t = _select_2(_tuples_2(_self, 2n), function (_x) {
      return _lessThanSign_2(_at_2(_x, 1n), _at_2(_x, 2n));
    });
    let _m = _Multiset_2(
      _collect_2(_t, function (_x) {
        let _i = _hyphenMinus_2(_at_2(_x, 2n), _at_2(_x, 1n));
        return _if_3(_greaterThanSign_2(_i, 6n), function () {
          return _hyphenMinus_2(12n, _i);
        }, function () {
          return _i;
        });
      }),
      _equalsSignEqualsSign_2,
    );
    return _collect_2(_listRange_2(1n, 6n), function (_x) {
      return _occurrencesOf_2(_m, _x);
    });
  },
], [
  ["forteNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLnJhaG5TZXRDbGFzc1RhYmxlLmtleUF0VmFsdWUoCgkJCXNlbGYucmFoblByaW1lRm9ybQoJCSkKCX0=",
  function (_self) {
    return _keyAtValue_2(
      _rahnSetClassTable_1(_system),
      _rahnPrimeForm_1(_self),
    );
  },
], [
  ["mandereauIntervalVector"],
  ["self", "modulus"],
  "eyA6c2VsZiA6bW9kdWx1cyB8CgkJbGV0IG0gPSBzZWxmLnR1cGxlcygyKS5jb2xsZWN0IHsgOnggfAoJCQkoeFsyXSAtIHhbMV0pICUgbW9kdWx1cwoJCX0uTXVsdGlzZXQoPT0pOwoJCVswIC4uIG1vZHVsdXMgLSAxXS5jb2xsZWN0IHsgOnggfAoJCQltLm9jY3VycmVuY2VzT2YoeCkKCQl9Cgl9",
  function (_self, _modulus) {
    let _m = _Multiset_2(
      _collect_2(_tuples_2(_self, 2n), function (_x) {
        return _percentSign_2(
          _hyphenMinus_2(_at_2(_x, 2n), _at_2(_x, 1n)),
          _modulus,
        );
      }),
      _equalsSignEqualsSign_2,
    );
    return _collect_2(
      _listRange_2(0n, _hyphenMinus_2(_modulus, 1n)),
      function (_x) {
        return _occurrencesOf_2(_m, _x);
      },
    );
  },
], [
  ["mandereauIntervalVector"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tYW5kZXJlYXVJbnRlcnZhbFZlY3RvcigxMikKCX0=",
  function (_self) {
    return _mandereauIntervalVector_2(_self, 12n);
  },
], [
  ["normalForm"],
  ["self", "f/2"],
  "eyA6c2VsZiA6Zi8yIHwKCQlzZWxmLmlzRW1wdHkuaWYgewoJCQlbXQoJCX0gewoJCQlsZXQgcCA9IHNlbGYuc29ydDsKCQkJbGV0IGsgPSBwLnNpemU7CgkJCWxldCBhID0gW107CgkJCWxldCByb3RhdGVBbmRaZXJvID0geyA6eCA6biB8CgkJCQlsZXQgeSA9IHgucm90YXRlKG4pOwoJCQkJbGV0IHogPSB5IC0geVsxXTsKCQkJCXogJSAxMgoJCQl9OwoJCQkxLnRvQ29sbGVjdChrKSB7IDpuIHwKCQkJCXAucm90YXRlQW5kWmVybyhuKQoJCQl9Lm1pbkJ5KGYvMikKCQl9Cgl9",
  function (_self, _f_2) {
    sl.splArityCheck(
      _f_2,
      2,
      "Function definition: _self, _f_2",
    );

    return _if_3(_isEmpty_1(_self), function () {
      return [];
    }, function () {
      let _p = _sort_1(_self);
      let _k = _size_1(_p);
      let _a = [];
      let _rotateAndZero_2 = function (_x, _n) {
        let _y = _rotate_2(_x, _n);
        let _z = _hyphenMinus_2(_y, _at_2(_y, 1n));
        return _percentSign_2(_z, 12n);
      };
      sl.splArityCheck(
        _rotateAndZero_2,
        2,
        "Initializer: _rotateAndZero_2",
      );
      return _minBy_2(
        _toCollect_3(1n, _k, function (_n) {
          return _rotateAndZero_2(_p, _n);
        }),
        _f_2,
      );
    });
  },
], [
  ["primeForm"],
  ["self", "f/2"],
  "eyA6c2VsZiA6Zi8yIHwKCQlbCgkJCXNlbGYubm9ybWFsRm9ybShmLzIpLAoJCQkoMTIgLSBzZWxmKS5ub3JtYWxGb3JtKGYvMikKCQldLm1pbkJ5KGYvMikKCX0=",
  function (_self, _f_2) {
    sl.splArityCheck(
      _f_2,
      2,
      "Function definition: _self, _f_2",
    );

    return _minBy_2([
      _normalForm_2(_self, _f_2),
      _normalForm_2(_hyphenMinus_2(12n, _self), _f_2),
    ], _f_2);
  },
], [
  ["rahnNormalForm"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ub3JtYWxGb3JtIHsgOmEgOmIgfAoJCQlhLnJldmVyc2UucHJlY2VkZXMoYi5yZXZlcnNlKQoJCX0KCX0=",
  function (_self) {
    return _normalForm_2(_self, function (_a, _b) {
      return _precedes_2(_reverse_1(_a), _reverse_1(_b));
    });
  },
], [
  ["rahnPrimeForm"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcmltZUZvcm0geyA6YSA6YiB8CgkJCWEucmV2ZXJzZS5wcmVjZWRlcyhiLnJldmVyc2UpCgkJfQoJfQ==",
  function (_self) {
    return _primeForm_2(_self, function (_a, _b) {
      return _precedes_2(_reverse_1(_a), _reverse_1(_b));
    });
  },
]]);
_declareMethodList_3(["System"], "AtonalTheory", [[
  ["forteSetClassTable"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oCgkJCSdGb3J0ZVNldENsYXNzVGFibGUnCgkJKQoJfQ==",
  function (_self) {
    return _requireLibraryItem_2(_self, "ForteSetClassTable");
  },
], [
  ["rahnSetClassTable"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oCgkJCSdSYWhuU2V0Q2xhc3NUYWJsZScKCQkpCgl9",
  function (_self) {
    return _requireLibraryItem_2(_self, "RahnSetClassTable");
  },
]]);
_addLibraryItem_2(
  _system,
  _recordToLibraryItem_1(
    _Record_1([
      ["name", "ForteSetClassTable"],
      ["category", "Music/AtonalTheory"],
      ["url", "https://rohandrape.net/sw/hmt/data/json/forte-table.json"],
      ["mimeType", "application/json"],
      ["parser", function (_r) {
        return _collect_2(_r, _IntegerVector_1);
      }],
    ]),
  ),
);
_addLibraryItem_2(
  _system,
  _recordToLibraryItem_1(
    _Record_1([
      ["name", "RahnSetClassTable"],
      ["category", "Music/AtonalTheory"],
      ["url", "https://rohandrape.net/sw/hmt/data/json/rahn-table.json"],
      ["mimeType", "application/json"],
      ["parser", function (_r) {
        return _collect_2(_r, _IntegerVector_1);
      }],
    ]),
  ),
);
