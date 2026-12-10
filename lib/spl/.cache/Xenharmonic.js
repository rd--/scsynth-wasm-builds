/*  Requires: Fraction  */

_declareMethodList_3(["Float"], "Xenharmonic", [[
  ["plompLeveltDissonance"],
  ["f1", "f2", "u1", "u2"],
  "eyA6ZjEgOmYyIDp1MSA6dTIgfAoJCWxldCBhID0gLTMuNTE7CgkJbGV0IGIgPSAtNS43NTsKCQlsZXQgZFN0YXIgPSAwLjI0OwoJCWxldCBzMSA9IDAuMDIwNzsKCQlsZXQgczIgPSAxOC45NjsKCQlsZXQgYzEgPSA1LjA7CgkJbGV0IGMyID0gLTUuMDsKCQlsZXQgcyA9IGRTdGFyIC8gKChzMSAqIG1pbihmMSwgZjIpKSArIHMyKTsKCQlsZXQgZkRpZiA9IGFicyhmMiAtIGYxKTsKCQlsZXQgZTEgPSBjMSAqIGV4cChhICogcyAqIGZEaWYpOwoJCWxldCBlMiA9IGMyICogZXhwKGIgKiBzICogZkRpZik7CgkJdTEgKiB1MiAqIChlMSArIGUyKQoJfQ==",
  sl.annotateFunction(function (_f1, _f2, _u1, _u2) {
    /* Statements */
    let _a = -3.51;
    let _b = -5.75;
    let _dStar = 0.24;
    let _s1 = 0.0207;
    let _s2 = 18.96;
    let _c1 = 5.0;
    let _c2 = -5.0;
    let _s = _solidus_2(
      _dStar,
      _plusSign_2(_asterisk_2(_s1, _min_2(_f1, _f2)), _s2),
    );
    let _fDif = _abs_1(_hyphenMinus_2(_f2, _f1));
    let _e1 = _asterisk_2(_c1, _exp_1(_asterisk_2(_asterisk_2(_a, _s), _fDif)));
    let _e2 = _asterisk_2(_c2, _exp_1(_asterisk_2(_asterisk_2(_b, _s), _fDif)));
    return _asterisk_2(_asterisk_2(_u1, _u2), _plusSign_2(_e1, _e2));
  }, ["f1", "f2", "u1", "u2"]),
]]);
_declareMethodList_3(["List"], "Xenharmonic", [[
  ["setharesDissonance"],
  ["p", "q"],
  "eyA6cCA6cSB8CgkJeyA6YSA6YiB8CgkJCWxldCBbZjEsIHUxXSA9IGE7CgkJCWxldCBbZjIsIHUyXSA9IGI7CgkJCXBsb21wTGV2ZWx0RGlzc29uYW5jZShmMSwgZjIsIHUxLCB1MikKCQl9LnRhYmxlKHAsIHEpLnN1bS5zdW0KCX0=",
  sl.annotateFunction(function (_p, _q) {
    /* Statements */
    return _sum_1(_sum_1(_table_3(
      sl.annotateFunction(function (_a, _b) {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_a, 2n);
        let _f1 = _at_2(__SplVar1, 1n);
        let _u1 = _at_2(__SplVar1, 2n);
        let __SplVar2 = _assertIsOfSize_2(_b, 2n);
        let _f2 = _at_2(__SplVar2, 1n);
        let _u2 = _at_2(__SplVar2, 2n);
        return _plompLeveltDissonance_4(_f1, _f2, _u1, _u2);
      }, ["a", "b"]),
      _p,
      _q,
    )));
  }, ["p", "q"]),
]]);
_declareMethodList_3(["Fraction"], "Xenharmonic", [[
  ["barlowDisharmonicity"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc09uZS5pZiB7CgkJCTAvMQoJCX0gewoJCQkxIC8gc2VsZi5iYXJsb3dIYXJtb25pY2l0eQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isOne_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _Fraction_2(0n, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(1n, _barlowHarmonicity_1(_self));
      }, []),
    );
  }, ["self"]),
], [
  ["barlowHarmonicity"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc09uZS5pZiB7CgkJCUluZmluaXR5CgkJfSB7CgkJCWxldCBxID0gc2VsZi5udW1lcmF0b3IuYmFybG93SW5kaWdlc3RpYmlsaXR5OwoJCQlsZXQgcCA9IHNlbGYuZGVub21pbmF0b3IuYmFybG93SW5kaWdlc3RpYmlsaXR5OwoJCQkocSAtIHApLnNpZ24gLyAocCArIHEpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isOne_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return Infinity;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _q = _barlowIndigestibility_1(_numerator_1(_self));
        let _p = _barlowIndigestibility_1(_denominator_1(_self));
        return _solidus_2(_sign_1(_hyphenMinus_2(_q, _p)), _plusSign_2(_p, _q));
      }, []),
    );
  }, ["self"]),
], [
  ["benedettiHeight"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5udW1lcmF0b3IgKiBzZWxmLmRlbm9taW5hdG9yCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_numerator_1(_self), _denominator_1(_self));
  }, ["self"]),
], [
  ["eulerGradusSuavitatis"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLm51bWVyYXRvcjsKCQlsZXQgZCA9IHNlbGYuZGVub21pbmF0b3I7CgkJbi5pc0NvcHJpbWUoZCkuaWYgewoJCQlsZXQgZmFjdG9ycyA9IG4ucHJpbWVGYWN0b3JzICsrIGQucHJpbWVGYWN0b3JzOwoJCQlmYWN0b3JzLnN1bSAtIGZhY3RvcnMuc2l6ZSArIDEKCQl9IHsKCQkJc2VsZi5lcnJvcignRnJhY3Rpb24+PmV1bGVyR3JhZHVzU3Vhdml0YXRpczogbi9kIG5vdCBjb3ByaW1lJykKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _numerator_1(_self);
    let _d = _denominator_1(_self);
    return _if_3(
      _isCoprime_2(_n, _d),
      sl.annotateFunction(function () {
        /* Statements */
        let _factors = _plusSignPlusSign_2(
          _primeFactors_1(_n),
          _primeFactors_1(_d),
        );
        return _plusSign_2(
          _hyphenMinus_2(_sum_1(_factors), _size_1(_factors)),
          1n,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(
          _self,
          "Fraction>>eulerGradusSuavitatis: n/d not coprime",
        );
      }, []),
    );
  }, ["self"]),
], [
  ["isPythagorean"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcmltZUxpbWl0IDw9IDMKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _lessThanSignEqualsSign_2(_primeLimit_1(_self), 3n);
  }, ["self"]),
], [
  ["keesSemiHeight"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtuLCBkXSA9IHNlbGYud2l0aG91dEZhY3RvcnNPZlR3by5udW1lcmF0b3JEZW5vbWluYXRvcjsKCQluLm1heChkKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar3 = _assertIsOfSize_2(
      _numeratorDenominator_1(_withoutFactorsOfTwo_1(_self)),
      2n,
    );
    let _n = _at_2(__SplVar3, 1n);
    let _d = _at_2(__SplVar3, 2n);
    return _max_2(_n, _d);
  }, ["self"]),
], [
  ["octaveReduce"],
  ["self", "octaveRatio"],
  "eyA6c2VsZiA6b2N0YXZlUmF0aW8gfAoJCXsgc2VsZiA8IDFMIH0ud2hpbGVUcnVlIHsKCQkJc2VsZiA6PSBzZWxmICogb2N0YXZlUmF0aW8KCQl9OwoJCXsgc2VsZiA+PSBvY3RhdmVSYXRpbyB9LndoaWxlVHJ1ZSB7CgkJCXNlbGYgOj0gc2VsZiAvIG9jdGF2ZVJhdGlvCgkJfTsKCQlzZWxmCgl9",
  sl.annotateFunction(function (_self, _octaveRatio) {
    /* Statements */
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_self, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _self = _asterisk_2(_self, _octaveRatio);
      }, []),
    );
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSignEqualsSign_2(_self, _octaveRatio);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _self = _solidus_2(_self, _octaveRatio);
      }, []),
    );
    return _self;
  }, ["self", "octaveRatio"]),
], [
  ["octaveReduce"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5vY3RhdmVSZWR1Y2UoMkwpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _octaveReduce_2(_self, 2n);
  }, ["self"]),
], [
  ["octaveReduceLogRule"],
  ["self", "octaveRatio"],
  "eyA6c2VsZiA6b2N0YXZlUmF0aW8gfAoJCWxldCBleHBvbmVudCA9IHNlbGYubG9nKG9jdGF2ZVJhdGlvKS5mbG9vci5uZWdhdGU7CgkJc2VsZiAqICgyLzEgXiBleHBvbmVudCkKCX0=",
  sl.annotateFunction(function (_self, _octaveRatio) {
    /* Statements */
    let _exponent = _negate_1(_floor_1(_log_2(_self, _octaveRatio)));
    return _asterisk_2(
      _self,
      _circumflexAccent_2(_Fraction_2(2n, 1n), _exponent),
    );
  }, ["self", "octaveRatio"]),
], [
  ["tenneyHeight"],
  ["self", "base"],
  "eyA6c2VsZiA6YmFzZSB8CgkJKHNlbGYubnVtZXJhdG9yICogc2VsZi5kZW5vbWluYXRvcikubG9nKGJhc2UpCgl9",
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    return _log_2(
      _asterisk_2(_numerator_1(_self), _denominator_1(_self)),
      _base,
    );
  }, ["self", "base"]),
], [
  ["tenneyHeight"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50ZW5uZXlIZWlnaHQoMikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _tenneyHeight_2(_self, 2n);
  }, ["self"]),
], [
  ["weilHeight"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5udW1lcmF0b3IubWF4KHNlbGYuZGVub21pbmF0b3IpLmxvZzIgKiAyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(
      _log2_1(_max_2(_numerator_1(_self), _denominator_1(_self))),
      2n,
    );
  }, ["self"]),
], [
  ["wilsonHeight"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYubnVtZXJhdG9yICogc2VsZi5kZW5vbWluYXRvcikucHJpbWVGYWN0b3JzLnN1bQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sum_1(
      _primeFactors_1(_asterisk_2(_numerator_1(_self), _denominator_1(_self))),
    );
  }, ["self"]),
], [
  ["withoutFactorsOfTwo"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcmltZUZhY3RvcnMucmVqZWN0IHsgOmVhY2ggfAoJCQlbMS8yIDJdLmluY2x1ZGVzKGVhY2gpCgkJfS5wcm9kdWN0IC8gMUwKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(
      _product_1(
        _reject_2(
          _primeFactors_1(_self),
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _includes_2([_Fraction_2(1n, 2n), 2n], _each);
          }, ["each"]),
        ),
      ),
      1n,
    );
  }, ["self"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "Xenharmonic", [[
  ["barlowIndigestibility"],
  ["p"],
  "eyA6cCB8CgkJcC5pc09uZS5pZiB7CgkJCTBMCgkJfSB7CgkJCXAuaXNQcmltZS5pZiB7CgkJCQkocCAtIDFMKS5zcXVhcmUgLyBwICogMkwKCQkJfSB7CgkJCQlwLnByaW1lRmFjdG9ycy5jb2xsZWN0IHsgOm4gfAoJCQkJCShuIC0gMUwpLnNxdWFyZSAvIG4gKiAyTAoJCQkJfS5zdW0KCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_p) {
    /* Statements */
    return _if_3(
      _isOne_1(_p),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isPrime_1(_p),
          sl.annotateFunction(function () {
            /* Statements */
            return _asterisk_2(
              _solidus_2(_square_1(_hyphenMinus_2(_p, 1n)), _p),
              2n,
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _sum_1(
              _collect_2(
                _primeFactors_1(_p),
                sl.annotateFunction(function (_n) {
                  /* Statements */
                  return _asterisk_2(
                    _solidus_2(_square_1(_hyphenMinus_2(_n, 1n)), _n),
                    2n,
                  );
                }, ["n"]),
              ),
            );
          }, []),
        );
      }, []),
    );
  }, ["p"]),
], [
  ["eulerGradusSuavitatis"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc09uZS5pZiB7CgkJCTFMCgkJfSB7CgkJCWxldCBmYWN0b3JzID0gc2VsZi5wcmltZUZhY3RvcnM7CgkJCWZhY3RvcnMuc3VtIC0gZmFjdG9ycy5zaXplICsgMUwKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isOne_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _factors = _primeFactors_1(_self);
        return _plusSign_2(
          _hyphenMinus_2(_sum_1(_factors), _size_1(_factors)),
          1n,
        );
      }, []),
    );
  }, ["self"]),
], [
  ["octaveReduce"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0ludGVnZXJWYWx1ZWROdW1iZXIuaWZGYWxzZSB7CgkJCXNlbGYuZXJyb3IoJ29jdGF2ZVJlZHVjZTogbm90IGludGVnZXInKQoJCX07CgkJRnJhY3Rpb24oc2VsZiwgMUwpLm9jdGF2ZVJlZHVjZSgyTCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _ifFalse_2(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "octaveReduce: not integer");
      }, []),
    );
    return _octaveReduce_2(_Fraction_2(_self, 1n), 2n);
  }, ["self"]),
]]);
_declareMethodList_3(["@Collection"], "Xenharmonic", [[
  ["benedettiHeight"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGJlbmVkZXR0aUhlaWdodC8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _benedettiHeight_1);
  }, ["self"]),
], [
  ["eulerGradusSuavitatis"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGV1bGVyR3JhZHVzU3Vhdml0YXRpcy8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _eulerGradusSuavitatis_1);
  }, ["self"]),
], [
  ["keesSemiHeight"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGtlZXNTZW1pSGVpZ2h0LzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _keesSemiHeight_1);
  }, ["self"]),
], [
  ["octaveReduce"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KG9jdGF2ZVJlZHVjZS8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _octaveReduce_1);
  }, ["self"]),
], [
  ["tenneyHeight"],
  ["self", "base"],
  "eyA6c2VsZiA6YmFzZSB8CgkJc2VsZi5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoLnRlbm5leUhlaWdodChiYXNlKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _tenneyHeight_2(_each, _base);
      }, ["each"]),
    );
  }, ["self", "base"]),
], [
  ["tenneyHeight"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHRlbm5leUhlaWdodC8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _tenneyHeight_1);
  }, ["self"]),
], [
  ["weilHeight"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHdlaWxIZWlnaHQvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _weilHeight_1);
  }, ["self"]),
], [
  ["wilsonHeight"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHdpbHNvbkhlaWdodC8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _wilsonHeight_1);
  }, ["self"]),
]]);
_declareMethodList_3(["@Collection"], "Xenharmonic", [[
  ["kurenniemiMajorMinorIndex"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGwgPSBzZWxmLmxjbS5sb2c7CgkJbGV0IGcgPSBzZWxmLmdjZC5sb2c7CgkJc2VsZi5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoLmxvZy5yZXNjYWxlKFtnLCBsXSwgWy0xLCAxXSkKCQl9LnN1bSAvIHNlbGYuc2l6ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _l = _log_1(_lcm_1(_self));
    let _g = _log_1(_gcd_1(_self));
    return _solidus_2(
      _sum_1(_collect_2(
        _self,
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _rescale_3(_log_1(_each), [_g, _l], [-1n, 1n]);
        }, ["each"]),
      )),
      _size_1(_self),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["@Number"], "Xenharmonic", [[
  ["diaschisma"],
  ["self"],
  "eyA6c2VsZiB8CgkJMjA0OC8yMDI1IF4gc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circumflexAccent_2(_Fraction_2(2048n, 2025n), _self);
  }, ["self"]),
], [
  ["diesis"],
  ["self"],
  "eyA6c2VsZiB8CgkJMTI4LzEyNSBeIHNlbGYKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circumflexAccent_2(_Fraction_2(128n, 125n), _self);
  }, ["self"]),
], [
  ["holdersComma"],
  ["self"],
  "eyA6c2VsZiB8CgkJMi5udGhSb290KDUzKSBeIHNlbGYKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circumflexAccent_2(_nthRoot_2(2n, 53n), _self);
  }, ["self"]),
], [
  ["mercatorsComma"],
  ["self"],
  "eyA6c2VsZiB8CgkJRnJhY3Rpb24oM0wgXiA1M0wsIDJMIF4gODRMKSBeIHNlbGYKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circumflexAccent_2(
      _Fraction_2(_circumflexAccent_2(3n, 53n), _circumflexAccent_2(2n, 84n)),
      _self,
    );
  }, ["self"]),
], [
  ["pythagoreanChroma"],
  ["self"],
  "eyA6c2VsZiB8CgkJMjE4Ny8yMDQ4IF4gc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circumflexAccent_2(_Fraction_2(2187n, 2048n), _self);
  }, ["self"]),
], [
  ["pythagoreanComma"],
  ["self"],
  "eyA6c2VsZiB8CgkJNTMxNDQxLzUyNDI4OCBeIHNlbGYKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circumflexAccent_2(_Fraction_2(531441n, 524288n), _self);
  }, ["self"]),
], [
  ["pythagoreanLimma"],
  ["self"],
  "eyA6c2VsZiB8CgkJMjU2LzI0MyBeIHNlbGYKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circumflexAccent_2(_Fraction_2(256n, 243n), _self);
  }, ["self"]),
], [
  ["ragisma"],
  ["self"],
  "eyA6c2VsZiB8CgkJNDM3NS80Mzc0IF4gc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circumflexAccent_2(_Fraction_2(4375n, 4374n), _self);
  }, ["self"]),
], [
  ["schisma"],
  ["self"],
  "eyA6c2VsZiB8CgkJMzI4MDUvMzI3NjggXiBzZWxmCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circumflexAccent_2(_Fraction_2(32805n, 32768n), _self);
  }, ["self"]),
], [
  ["septimalComma"],
  ["self"],
  "eyA6c2VsZiB8CgkJNjQvNjMgXiBzZWxmCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circumflexAccent_2(_Fraction_2(64n, 63n), _self);
  }, ["self"]),
], [
  ["syntonicComma"],
  ["self"],
  "eyA6c2VsZiB8CgkJODEvODAgXiBzZWxmCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circumflexAccent_2(_Fraction_2(81n, 80n), _self);
  }, ["self"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "Xenharmonic", [[
  ["tonalityDiamond"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBbMUwsIDNMIC4uIHNlbGZdOwoJCWxldCBvID0gbi5jb2xsZWN0IHsgOmkgfAoJCQlpLm9jdGF2ZVJlZHVjZQoJCX0uc29ydDsKCQlsZXQgdSA9IDFMIC8gbzsKCQl7IDppIDpqIHwKCQkJKGkgKiBqKS5vY3RhdmVSZWR1Y2UKCQl9LnRhYmxlKHUsIG8pCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _listThenTo_3(1n, 3n, _self);
    let _o = _sort_1(_collect_2(
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _octaveReduce_1(_i);
      }, ["i"]),
    ));
    let _u = _solidus_2(1n, _o);
    return _table_3(
      sl.annotateFunction(function (_i, _j) {
        /* Statements */
        return _octaveReduce_1(_asterisk_2(_i, _j));
      }, ["i", "j"]),
      _u,
      _o,
    );
  }, ["self"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "Xenharmonic", [[
  ["yunikSwiftConsonanceTable"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJMkwudG9Db2xsZWN0KHNlbGYpIHsgOm4gfAoJCQlsZXQgbSA9IChuIC8gMkwpLmNlaWxpbmc7CgkJCVJhbmdlKG0sIG4gLSAxTCkuc2VsZWN0IHsgOmQgfAoJCQkJZC5pc0NvcHJpbWUobikKCQkJfS5jb2xsZWN0IHsgOmQgfAoJCQkJKG4gLyBkKQoJCQkJLT4KCQkJCShuICogZCkuc3FydC4vCgkJCX0KCQl9LmNhdGVuYXRlLnNvcnRPbiEodmFsdWUvMSkucmV2ZXJzZS5maXJzdChvcGVyYW5kKQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _first_2(
      _reverse_1(
        _sortOnInPlace_2(
          _catenate_1(
            _toCollect_3(
              2n,
              _self,
              sl.annotateFunction(function (_n) {
                /* Statements */
                let _m = _ceiling_1(_solidus_2(_n, 2n));
                return _collect_2(
                  _select_2(
                    _Range_2(_m, _hyphenMinus_2(_n, 1n)),
                    sl.annotateFunction(function (_d) {
                      /* Statements */
                      return _isCoprime_2(_d, _n);
                    }, ["d"]),
                  ),
                  sl.annotateFunction(function (_d) {
                    /* Statements */
                    return _hyphenMinusGreaterThanSign_2(
                      _solidus_2(_n, _d),
                      _solidus_1(_sqrt_1(_asterisk_2(_n, _d))),
                    );
                  }, ["d"]),
                );
              }, ["n"]),
            ),
          ),
          _value_1,
        ),
      ),
      _operand,
    );
  }, ["self", "operand"]),
], [
  ["yunikSwiftScaleMerit"],
  ["k"],
  "eyA6ayB8CgkJbGV0IHMgPSAxMjAwTCAvIGs7CgkJeXVuaWtTd2lmdENvbnNvbmFuY2VUYWJsZSgyMUwsIDUwTCkuY29sbGVjdCB7IDpqIHwKCQkJMUwudG8oayAtIDFMKS5zdW0geyA6aSB8CgkJCQlsZXQgciA9IChzICogaSkuY2VudHNUb1JhdGlvOwoJCQkJKGoua2V5LnJlbGF0aXZlQ2hhbmdlKHIpLmFicyA8IDAuMDA1KS5pZiB7CgkJCQkJai52YWx1ZQoJCQkJfSB7CgkJCQkJMC4wCgkJCQl9CgkJCX0KCQl9LnN1bSAvIGsKCX0=",
  sl.annotateFunction(function (_k) {
    /* Statements */
    let _s = _solidus_2(1200n, _k);
    return _solidus_2(
      _sum_1(
        _collect_2(
          _yunikSwiftConsonanceTable_2(21n, 50n),
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _sum_2(
              _to_2(1n, _hyphenMinus_2(_k, 1n)),
              sl.annotateFunction(function (_i) {
                /* Statements */
                let _r = _centsToRatio_1(_asterisk_2(_s, _i));
                return _if_3(
                  _lessThanSign_2(
                    _abs_1(_relativeChange_2(_key_1(_j), _r)),
                    0.005,
                  ),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _value_1(_j);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return 0.0;
                  }, []),
                );
              }, ["i"]),
            );
          }, ["j"]),
        ),
      ),
      _k,
    );
  }, ["k"]),
]]);
