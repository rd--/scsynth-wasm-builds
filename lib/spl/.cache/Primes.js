/*  Requires: Cache Collection Fraction Integer  */

_declareMethodList_3(["Integer", "@SmallInteger"], "Primes", [[
  ["assertIsPrime"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hc3NlcnQgewoJCQlzZWxmLmlzUHJpbWUKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _assert_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _isPrime_1(_self);
      }, []),
    );
  }, ["self"]),
], [
  ["carmichaelLambda"],
  ["n"],
  "eyA6biB8CgkJKG4gPiAwTCkuaWYgewoJCQlsZXQgZSA9IG4uZXVsZXJQaGk7CgkJCSgKCQkJCVsxTCAyTCA0TF0uaW5jbHVkZXMobikgfCB7CgkJCQkJbi5pc09kZCAmIHsKCQkJCQkJbi5pc1ByaW1lUG93ZXIKCQkJCQl9CgkJCQl9CgkJCSkuaWYgewoJCQkJZQoJCQl9IHsKCQkJCW4ubG9nKDJMKS5pc0ludGVnZXJWYWx1ZWROdW1iZXIuaWYgewoJCQkJCWUgLyAyTAoJCQkJfSB7CgkJCQkJbi5mYWN0b3JJbnRlZ2VyLmNvbGxlY3QgeyA6eCB8CgkJCQkJCSh4WzFdIF4geFsyXSkuY2FybWljaGFlbExhbWJkYQoJCQkJCX0ubGNtCgkJCQl9CgkJCX0KCQl9IHsKCQkJbi5lcnJvcignY2FybWljaGFlbExhbWJkYTogbmVnYXRpdmUnKQoJCX0KCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _greaterThanSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        let _e = _eulerPhi_1(_n);
        return _if_3(
          _verticalLine_2(
            _includes_2([1n, 2n, 4n], _n),
            sl.annotateFunction(function () {
              /* Statements */
              return _ampersand_2(
                _isOdd_1(_n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _isPrimePower_1(_n);
                }, []),
              );
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _e;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _isIntegerValuedNumber_1(_log_2(_n, 2n)),
              sl.annotateFunction(function () {
                /* Statements */
                return _solidus_2(_e, 2n);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _lcm_1(
                  _collect_2(
                    _factorInteger_1(_n),
                    sl.annotateFunction(function (_x) {
                      /* Statements */
                      return _carmichaelLambda_1(
                        _circumflexAccent_2(_at_2(_x, 1n), _at_2(_x, 2n)),
                      );
                    }, ["x"]),
                  ),
                );
              }, []),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_n, "carmichaelLambda: negative");
      }, []),
    );
  }, ["n"]),
], [
  ["compositePi"],
  ["n"],
  "eyA6biB8CgkJMUwudG9Db2xsZWN0KG4pIHsgOmkgfAoJCQl7IDp4IHwKCQkJCWkgKyB4LnByaW1lUGkgKyAxTAoJCQl9LmZpeGVkUG9pbnQoaSArIGkucHJpbWVQaSArIDFMKQoJCX0uc2VsZWN0IHsgOnggfAoJCQl4IDw9IG4KCQl9LnNpemUKCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _size_1(
      _select_2(
        _toCollect_3(
          1n,
          _n,
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _fixedPoint_2(
              sl.annotateFunction(function (_x) {
                /* Statements */
                return _plusSign_2(_plusSign_2(_i, _primePi_1(_x)), 1n);
              }, ["x"]),
              _plusSign_2(_plusSign_2(_i, _primePi_1(_i)), 1n),
            );
          }, ["i"]),
        ),
        sl.annotateFunction(function (_x) {
          /* Statements */
          return _lessThanSignEqualsSign_2(_x, _n);
        }, ["x"]),
      ),
    );
  }, ["n"]),
], [
  ["copelandErdosSequence"],
  ["n"],
  "eyA6biB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCWxldCBpID0gMUw7CgkJeyBhbnN3ZXIuc2l6ZSA8IG4gfS53aGlsZVRydWUgewoJCQlhbnN3ZXIuYWRkQWxsISgKCQkJCWkucHJpbWUuaW50ZWdlckRpZ2l0cygxMEwpCgkJCSk7CgkJCWkgOj0gaSArIDFMCgkJfTsKCQlhbnN3ZXIudGFrZShuKQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _answer = [];
    let _i = 1n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_size_1(_answer), _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addAllInPlace_2(_answer, _integerDigits_2(_prime_1(_i), 10n));
        return _i = _plusSign_2(_i, 1n);
      }, []),
    );
    return _take_2(_answer, _n);
  }, ["n"]),
], [
  ["distinctPrimeFactors"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcmltZUZhY3Rvcml6YXRpb24uU2V0Lkxpc3QKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _List_1(_Set_1(_primeFactorization_1(_self)));
  }, ["self"]),
], [
  ["euclidNumber"],
  ["n"],
  "eyA6biB8CgkJMUwgKyBuLnByaW1vcmlhbAoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _plusSign_2(1n, _primorial_1(_n));
  }, ["n"]),
], [
  ["factorInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGkgPSBJbnRlZ2VyKHNlbGYpOwoJCVstMUwgMEwgMUxdLmluY2x1ZGVzKGkpLmlmIHsKCQkJW1tpLCAxTF1dCgkJfSB7CgkJCXNlbGYuaXNOZWdhdGl2ZS5pZiB7CgkJCQlsZXQgYW5zd2VyID0gc2VsZi5uZWdhdGUuZmFjdG9ySW50ZWdlcjsKCQkJCWFuc3dlci5hZGRGaXJzdCEoWy0xTCwgMUxdKTsKCQkJCWFuc3dlcgoJCQl9IHsKCQkJCXNlbGYucHJpbWVGYWN0b3JpemF0aW9uCgkJCQkuc29ydGVkRWxlbWVudHMKCQkJCS5jb2xsZWN0KGtleUFuZFZhbHVlLzEpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _i = _Integer_1(_self);
    return _if_3(
      _includes_2([-1n, 0n, 1n], _i),
      sl.annotateFunction(function () {
        /* Statements */
        return [[_i, 1n]];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isNegative_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            let _answer = _factorInteger_1(_negate_1(_self));
            _addFirstInPlace_2(_answer, [-1n, 1n]);
            return _answer;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _collect_2(
              _sortedElements_1(_primeFactorization_1(_self)),
              _keyAndValue_1,
            );
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["fermatQuotient"],
  ["a", "p"],
  "eyA6YSA6cCB8CgkJbGV0IG4gPSBhIF4gKHAgLSAxTCkgLSAxTDsKCQluIC8vIHAKCX0=",
  sl.annotateFunction(function (_a, _p) {
    /* Statements */
    let _n = _hyphenMinus_2(
      _circumflexAccent_2(_a, _hyphenMinus_2(_p, 1n)),
      1n,
    );
    return _solidusSolidus_2(_n, _p);
  }, ["a", "p"]),
], [
  ["fortunateNumber"],
  ["n"],
  "eyA6biB8CgkJbGV0IHAgPSBwcmltb3JpYWwobik7CgkJbmV4dFByaW1lKHAgKyAxTCkgLSBwCgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _p = _primorial_1(_n);
    return _hyphenMinus_2(_nextPrime_1(_plusSign_2(_p, 1n)), _p);
  }, ["n"]),
], [
  ["greatestPrimeFactor"],
  ["n"],
  "eyA6biB8CgkJKG4gPD0gMUwpLmlmIHsKCQkJMUwKCQl9IHsKCQkJbi5wcmltZUZhY3RvcnMubGFzdAoJCX0KCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _lessThanSignEqualsSign_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _last_1(_primeFactors_1(_n));
      }, []),
    );
  }, ["n"]),
], [
  ["indexOfPrime"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtCgkJLmNhY2hlZFByaW1lc0xpc3RFeHRlbmRlZFRvUHJpbWUoc2VsZikKCQkuYmluYXJ5U2VhcmNoKHNlbGYpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _binarySearch_2(
      _cachedPrimesListExtendedToPrime_2(_system, _self),
      _self,
    );
  }, ["self"]),
], [
  ["interprime"],
  ["n"],
  "eyA6biB8CgkJbGV0IGEgPSAobiArIDFMKS5wcmltZTsKCQlsZXQgYiA9IChuICsgMkwpLnByaW1lOwoJCShhICsgYikgLyAyTAoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a = _prime_1(_plusSign_2(_n, 1n));
    let _b = _prime_1(_plusSign_2(_n, 2n));
    return _solidus_2(_plusSign_2(_a, _b), 2n);
  }, ["n"]),
], [
  ["isAlmostPrime"],
  ["self", "k"],
  "eyA6c2VsZiA6ayB8CgkJc2VsZi5wcmltZUZhY3RvcnMuc2l6ZSA9IGsKCX0=",
  sl.annotateFunction(function (_self, _k) {
    /* Statements */
    return _equalsSign_2(_size_1(_primeFactors_1(_self)), _k);
  }, ["self", "k"]),
], [
  ["isBalancedPrime"],
  ["n"],
  "eyA6biB8CgkJKG4gPj0gMykgJiB7CgkJCW4uaXNQcmltZSAmIHsKCQkJCW4ucHJpbWVCYWxhbmNlID0gMAoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _ampersand_2(
      _greaterThanSignEqualsSign_2(_n, 3n),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _isPrime_1(_n),
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_primeBalance_1(_n), 0n);
          }, []),
        );
      }, []),
    );
  }, ["n"]),
], [
  ["isCarmichaelNumber"],
  ["n"],
  "eyA6biB8CgkJbGV0IG0gPSBuLmNhcm1pY2hhZWxMYW1iZGE7CgkJKChuICUgbSkgPSAxKSAmIHsKCQkJbi5pc1ByaW1lLm5vdAoJCX0KCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = _carmichaelLambda_1(_n);
    return _ampersand_2(
      _equalsSign_2(_percentSign_2(_n, _m), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _not_1(_isPrime_1(_n));
      }, []),
    );
  }, ["n"]),
], [
  ["isChenPrime"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ByaW1lICYgewoJCQkoc2VsZiArIDIpLmlzUHJpbWUgfCB7CgkJCQkoc2VsZiArIDIpLmlzU2VtaXByaW1lCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isPrime_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _verticalLine_2(
          _isPrime_1(_plusSign_2(_self, 2n)),
          sl.annotateFunction(function () {
            /* Statements */
            return _isSemiprime_1(_plusSign_2(_self, 2n));
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["isComposite"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLmFiczsKCQkobiA8IDMpLmlmIHsKCQkJZmFsc2UKCQl9IHsKCQkJbi5pc1ByaW1lLm5vdAoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _abs_1(_self);
    return _if_3(
      _lessThanSign_2(_n, 3n),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _not_1(_isPrime_1(_n));
      }, []),
    );
  }, ["self"]),
], [
  ["isCoprime"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLmdjZChhbkludGVnZXIpID0gMQoJfQ==",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _equalsSign_2(_gcd_2(_self, _anInteger), 1n);
  }, ["self", "anInteger"]),
], [
  ["isFullReptendPrime"],
  ["n", "p"],
  "eyA6biA6cCB8CgkJbXVsdGlwbGljYXRpdmVPcmRlcihwLCBuKSA9IChuIC0gMSkKCX0=",
  sl.annotateFunction(function (_n, _p) {
    /* Statements */
    return _equalsSign_2(
      _multiplicativeOrder_2(_p, _n),
      _hyphenMinus_2(_n, 1n),
    );
  }, ["n", "p"]),
], [
  ["isFullReptendPrime"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiA9IDcgfCB7CgkJCXNlbGYuaXNQcmltZSAmIHsKCQkJCXNlbGYucHJpbWl0aXZlUm9vdExpc3QuaW5jbHVkZXMoMTApCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _verticalLine_2(
      _equalsSign_2(_self, 7n),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _isPrime_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return _includes_2(_primitiveRootList_1(_self), 10n);
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["isGaussianPrime"],
  ["self"],
  "eyA6c2VsZiB8CgkJaXNHYXVzc2lhblByaW1lUGFpcihzZWxmLCAwTCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isGaussianPrimePair_2(_self, 0n);
  }, ["self"]),
], [
  ["isGaussianPrimePair"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJbGV0IGYgPSB7IDpuIHwKCQkJbi5pc1ByaW1lICYgewoJCQkJKG4gJSA0TCkgPSAzTAoJCQl9CgkJfTsKCQkoYSA9IDBMKS5pZiB7CgkJCWIuYWJzLmlzUHJpbWUgJiB7CgkJCQlmKGIuYWJzKQoJCQl9CgkJfSB7CgkJCShiID0gMEwpLmlmIHsKCQkJCWEuYWJzLmlzUHJpbWUgJiB7CgkJCQkJZihhLmFicykKCQkJCX0KCQkJfSB7CgkJCQkoYS5zcXVhcmUgKyBiLnNxdWFyZSkuaXNQcmltZQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    let _f_1 = sl.annotateFunction(function (_n) {
      /* Statements */
      return _ampersand_2(
        _isPrime_1(_n),
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_percentSign_2(_n, 4n), 3n);
        }, []),
      );
    }, ["n"]);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _if_3(
      _equalsSign_2(_a, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _isPrime_1(_abs_1(_b)),
          sl.annotateFunction(function () {
            /* Statements */
            return _f_1(_abs_1(_b));
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_b, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _isPrime_1(_abs_1(_a)),
              sl.annotateFunction(function () {
                /* Statements */
                return _f_1(_abs_1(_a));
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _isPrime_1(_plusSign_2(_square_1(_a), _square_1(_b)));
          }, []),
        );
      }, []),
    );
  }, ["a", "b"]),
], [
  ["isLesserCousinPrime"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ByaW1lICYgewoJCQkoc2VsZiArIDQpLmlzUHJpbWUKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isPrime_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _isPrime_1(_plusSign_2(_self, 4n));
      }, []),
    );
  }, ["self"]),
], [
  ["isLesserTwinPrime"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ByaW1lICYgewoJCQlzZWxmICsgMkwgPSBzZWxmLm5leHRQcmltZQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isPrime_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_plusSign_2(_self, 2n), _nextPrime_1(_self));
      }, []),
    );
  }, ["self"]),
], [
  ["isLucasCarmichaelNumber"],
  ["n"],
  "eyA6biB8CgkJbi5pc1ByaW1lLm5vdCAmIHsKCQkJbGV0IGYgPSBuLmZhY3RvckludGVnZXIudHJhbnNwb3NlOwoJCQlsZXQgYSA9IGZbMl0udW5pcXVlKD09KTsKCQkJYSA9IFsxTF0gJiB7CgkJCQlsZXQgYiA9ICgobiArIDFMKSAlIChmWzFdICsgMUwpKS51bmlxdWUoPT0pOwoJCQkJYiA9IFswTF0KCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _ampersand_2(
      _not_1(_isPrime_1(_n)),
      sl.annotateFunction(function () {
        /* Statements */
        let _f = _transpose_1(_factorInteger_1(_n));
        let _a = _unique_2(_at_2(_f, 2n), _equalsSignEqualsSign_2);
        return _ampersand_2(
          _equalsSign_2(_a, [1n]),
          sl.annotateFunction(function () {
            /* Statements */
            let _b = _unique_2(
              _percentSign_2(
                _plusSign_2(_n, 1n),
                _plusSign_2(_at_2(_f, 1n), 1n),
              ),
              _equalsSignEqualsSign_2,
            );
            return _equalsSign_2(_b, [0n]);
          }, []),
        );
      }, []),
    );
  }, ["n"]),
], [
  ["isPowerfulNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcmltZUZhY3Rvcml6YXRpb24udmFsdWVzQW5kQ291bnRzLmFsbFNhdGlzZnkgeyA6ZWFjaCB8CgkJCWVhY2ggPiAxCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allSatisfy_2(
      _valuesAndCounts_1(_primeFactorization_1(_self)),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _greaterThanSign_2(_each, 1n);
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["isPrime"],
  ["n"],
  "eyA6biB8CgkJbi5pc1ByaW1lVHJpYWxEaXZpc2lvbgoJCS8qCgkJbi5pc0ludGVnZXIgJiB7CgkJCShuID4gMSkgJiB7CgkJCQluLmlzU21hbGxQcmltZSB8IHsKCQkJCQluLmlzU21hbGxQcmltZU11bHRpcGxlLm5vdCAmIHsKCQkJCQkJbi5pc1ByaW1lVHJpYWxEaXZpc2lvbgoJCQkJCX0KCQkJCX0KCQkJfQoJCX0KCQkqLwoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _isPrimeTrialDivision_1(_n);
  }, ["n"]),
], [
  ["isPrimeTrialDivision"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0ludGVnZXJWYWx1ZWROdW1iZXIgJiB7CgkJCShzZWxmIDw9IDFMKS5pZiB7CgkJCQlmYWxzZQoJCQl9IHsKCQkJCShzZWxmICUgMkwgPSAwTCkuaWYgewoJCQkJCXNlbGYgPSAyTAoJCQkJfSB7CgkJCQkJbGV0IGxpbWl0ID0gc2VsZi5pc3FydDsKCQkJCQkzTC50b0J5KGxpbWl0LCAyTCkubm9uZVNhdGlzZnkgeyA6ZWFjaCB8CgkJCQkJCXNlbGYgJSBlYWNoID0gMEwKCQkJCQl9CgkJCQl9CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSignEqualsSign_2(_self, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return false;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _equalsSign_2(_percentSign_2(_self, 2n), 0n),
              sl.annotateFunction(function () {
                /* Statements */
                return _equalsSign_2(_self, 2n);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                let _limit = _isqrt_1(_self);
                return _noneSatisfy_2(
                  _toBy_3(3n, _limit, 2n),
                  sl.annotateFunction(function (_each) {
                    /* Statements */
                    return _equalsSign_2(_percentSign_2(_self, _each), 0n);
                  }, ["each"]),
                );
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["isPrimeWilson"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgPCAyTCkuaWYgewoJCQlmYWxzZQoJCX0gewoJCQkoKHNlbGYgLSAxTCkuZmFjdG9yaWFsICsgMUwpLmRpdmlzaWJsZShzZWxmKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_self, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _divisible_2(
          _plusSign_2(_factorial_1(_hyphenMinus_2(_self, 1n)), 1n),
          _self,
        );
      }, []),
    );
  }, ["self"]),
], [
  ["isProperPrime"],
  ["n"],
  "eyA6biB8CgkJKG4gJSAxMEwpID0gMUwgJiB7CgkJCW4uaXNGdWxsUmVwdGVuZFByaW1lCgkJfQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _ampersand_2(
      _equalsSign_2(_percentSign_2(_n, 10n), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _isFullReptendPrime_1(_n);
      }, []),
    );
  }, ["n"]),
], [
  ["isPythagoreanPrime"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ByaW1lICYgewoJCQkoKHNlbGYgLSAxTCkgJSA0TCkgPSAwTAoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isPrime_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_percentSign_2(_hyphenMinus_2(_self, 1n), 4n), 0n);
      }, []),
    );
  }, ["self"]),
], [
  ["isRegularPrime"],
  ["p"],
  "eyA6cCB8CgkJcCA+IDJMICYgewoJCQlwLmlzUHJpbWUgJiB7CgkJCQlsZXQgayA9IDFMOwoJCQkJewoJCQkJCSgyTCAqIGspIDw9IChwIC0gM0wpICYgewoJCQkJCQkoMkwgKiBrKQoJCQkJCQkuYmVybm91bGxpTnVtYmVyCgkJCQkJCS5udW1lcmF0b3IgJSBwICE9IDBMCgkJCQkJfQoJCQkJfS53aGlsZVRydWUgewoJCQkJCWsgOj0gayArIDFMCgkJCQl9OwoJCQkJKDJMICogaykgPiAocCAtIDNMKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_p) {
    /* Statements */
    return _ampersand_2(
      _greaterThanSign_2(_p, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _isPrime_1(_p),
          sl.annotateFunction(function () {
            /* Statements */
            let _k = 1n;
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _ampersand_2(
                  _lessThanSignEqualsSign_2(
                    _asterisk_2(2n, _k),
                    _hyphenMinus_2(_p, 3n),
                  ),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _exclamationMarkEqualsSign_2(
                      _percentSign_2(
                        _numerator_1(_bernoulliNumber_1(_asterisk_2(2n, _k))),
                        _p,
                      ),
                      0n,
                    );
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _k = _plusSign_2(_k, 1n);
              }, []),
            );
            return _greaterThanSign_2(
              _asterisk_2(2n, _k),
              _hyphenMinus_2(_p, 3n),
            );
          }, []),
        );
      }, []),
    );
  }, ["p"]),
], [
  ["isSemiprime"],
  ["n"],
  "eyA6biB8CgkJbi5mYWN0b3JJbnRlZ2VyLmNvbHVtbigyTCkuc3VtID0gMkwKCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _equalsSign_2(_sum_1(_column_2(_factorInteger_1(_n), 2n)), 2n);
  }, ["n"]),
], [
  ["isSmallPrime"],
  ["n"],
  "eyA6biB8CgkJbiA8IDIxMkwgJiB7CgkJCXN5c3RlbS5zbWFsbFByaW1lcy5pbmNsdWRlcyhuKQoJCX0KCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _ampersand_2(
      _lessThanSign_2(_n, 212n),
      sl.annotateFunction(function () {
        /* Statements */
        return _includes_2(_smallPrimes_1(_system), _n);
      }, []),
    );
  }, ["n"]),
], [
  ["isSmallPrimeMultiple"],
  ["n"],
  "eyA6biB8CgkJc3lzdGVtLnNtYWxsUHJpbWVzLmFueVNhdGlzZnkgeyA6cCB8CgkJCW4gJSBwID0gMEwKCQl9Cgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _anySatisfy_2(
      _smallPrimes_1(_system),
      sl.annotateFunction(function (_p) {
        /* Statements */
        return _equalsSign_2(_percentSign_2(_n, _p), 0n);
      }, ["p"]),
    );
  }, ["n"]),
], [
  ["isSternPrime"],
  ["n"],
  "eyA6biB8CgkJbi5pc1ByaW1lICYgewoJCQlsZXQgayA9IChuIC8gMkwpLmlzcXJ0OwoJCQl7CgkJCQlrID4gMEwgJiB7CgkJCQkJKG4gLSAoMkwgKiBrLnNxdWFyZSkpLmlzUHJpbWUubm90CgkJCQl9CgkJCX0ud2hpbGVUcnVlIHsKCQkJCWsgOj0gayAtIDFMCgkJCX07CgkJCWsuaXNaZXJvCgkJfQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _ampersand_2(
      _isPrime_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        let _k = _isqrt_1(_solidus_2(_n, 2n));
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _greaterThanSign_2(_k, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                return _not_1(
                  _isPrime_1(
                    _hyphenMinus_2(_n, _asterisk_2(2n, _square_1(_k))),
                  ),
                );
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _k = _hyphenMinus_2(_k, 1n);
          }, []),
        );
        return _isZero_1(_k);
      }, []),
    );
  }, ["n"]),
], [
  ["isStrongPrime"],
  ["n"],
  "eyA6biB8CgkJKG4gPj0gM0wpICYgewoJCQluLmlzUHJpbWUgJiB7CgkJCQluLnByaW1lQmFsYW5jZSA+IDBMCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _ampersand_2(
      _greaterThanSignEqualsSign_2(_n, 3n),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _isPrime_1(_n),
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSign_2(_primeBalance_1(_n), 0n);
          }, []),
        );
      }, []),
    );
  }, ["n"]),
], [
  ["isStrongPseudoprime"],
  ["n", "b"],
  "eyA6biA6YiB8CgkJbi5pc0V2ZW4ubm90ICYgewoJCQluLmlzUHJpbWUubm90ICYgewoJCQkJbGV0IHMgPSBpbnRlZ2VyRXhwb25lbnQobiAtIDFMLCAyTCk7CgkJCQlsZXQgZCA9IChuIC0gMUwpIC8gKDJMIF4gcyk7CgkJCQlwb3dlck1vZChiLCBkLCBuKSA9IDFMIHwgewoJCQkJCTFMLnRvKHMpLmFueVNhdGlzZnkgeyA6aSB8CgkJCQkJCWxldCB6ID0gZCAqICgyTCBeIChpIC0gMUwpKTsKCQkJCQkJcG93ZXJNb2QoYiwgeiwgbikgPSAobiAtIDFMKQoJCQkJCX0KCQkJCX0KCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_n, _b) {
    /* Statements */
    return _ampersand_2(
      _not_1(_isEven_1(_n)),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _not_1(_isPrime_1(_n)),
          sl.annotateFunction(function () {
            /* Statements */
            let _s = _integerExponent_2(_hyphenMinus_2(_n, 1n), 2n);
            let _d = _solidus_2(
              _hyphenMinus_2(_n, 1n),
              _circumflexAccent_2(2n, _s),
            );
            return _verticalLine_2(
              _equalsSign_2(_powerMod_3(_b, _d, _n), 1n),
              sl.annotateFunction(function () {
                /* Statements */
                return _anySatisfy_2(
                  _to_2(1n, _s),
                  sl.annotateFunction(function (_i) {
                    /* Statements */
                    let _z = _asterisk_2(
                      _d,
                      _circumflexAccent_2(2n, _hyphenMinus_2(_i, 1n)),
                    );
                    return _equalsSign_2(
                      _powerMod_3(_b, _z, _n),
                      _hyphenMinus_2(_n, 1n),
                    );
                  }, ["i"]),
                );
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["n", "b"]),
], [
  ["isWeakPrime"],
  ["n"],
  "eyA6biB8CgkJKG4gPj0gM0wpICYgewoJCQluLmlzUHJpbWUgJiB7CgkJCQluLnByaW1lQmFsYW5jZSA8IDBMCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _ampersand_2(
      _greaterThanSignEqualsSign_2(_n, 3n),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _isPrime_1(_n),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSign_2(_primeBalance_1(_n), 0n);
          }, []),
        );
      }, []),
    );
  }, ["n"]),
], [
  ["leastPrimeFactor"],
  ["n"],
  "eyA6biB8CgkJWwoJCQl7IG4gPCAyTCB9IC0+IHsgMUwgfSwKCQkJeyBkaXZpc2libGUobiwgMkwpIH0gLT4geyAyTCB9LAoJCQl7IGRpdmlzaWJsZShuLCAzTCkgfSAtPiB7IDNMIH0sCgkJCXsgZGl2aXNpYmxlKG4sIDVMKSB9IC0+IHsgNUwgfSwKCQkJeyB0cnVlIH0gLT4gewoJCQkJd2l0aFJldHVybiB7IDpyZXR1cm4vMSB8CgkJCQkJbGV0IGluYyA9IFs0TCAyTCA0TCAyTCA0TCA2TCAyTCA2TF07CgkJCQkJbGV0IGsgPSA3TDsKCQkJCQlsZXQgaSA9IDFMOwoJCQkJCXsKCQkJCQkJayAqIGsgPD0gbgoJCQkJCX0ud2hpbGVUcnVlIHsKCQkJCQkJZGl2aXNpYmxlKG4sIGspLmlmVHJ1ZSB7CgkJCQkJCQlrLnJldHVybgoJCQkJCQl9OwoJCQkJCQlrIDo9IGsgKyBpbmNbaV07CgkJCQkJCWkgOj0gKGkgPCA4TCkuaWYgeyBpICsgMUwgfSB7IDFMIH0KCQkJCQl9OwoJCQkJCW4KCQkJCX0KCQkJfQoJCV0ud2hpY2gKCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _which_1([
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _lessThanSign_2(_n, 2n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return 1n;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _divisible_2(_n, 2n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return 2n;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _divisible_2(_n, 3n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return 3n;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _divisible_2(_n, 5n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return 5n;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return true;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _withReturn_1(sl.annotateFunction(function (_return_1) {
            sl.splArityCheck(
              _return_1,
              1,
              "Function definition: _return_1",
            ); /* Statements */
            let _inc = [4n, 2n, 4n, 2n, 4n, 6n, 2n, 6n];
            let _k = 7n;
            let _i = 1n;
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _lessThanSignEqualsSign_2(_asterisk_2(_k, _k), _n);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _ifTrue_2(
                  _divisible_2(_n, _k),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _return_1(_k);
                  }, []),
                );
                _k = _plusSign_2(_k, _at_2(_inc, _i));
                return _i = _if_3(
                  _lessThanSign_2(_i, 8n),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _plusSign_2(_i, 1n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return 1n;
                  }, []),
                );
              }, []),
            );
            return _n;
          }, ["return/1"]));
        }, []),
      ),
    ]);
  }, ["n"]),
], [
  ["leastPrimeFactorList"],
  ["n"],
  "eyA6biB8CgkJbGV0IGxwID0gTGlzdChuLCAwTCk7CgkJbGV0IHByID0gW107CgkJbHBbMUxdIDo9IDFMOwoJCTJMLnRvRG8obikgeyA6aSB8CgkJCWxldCBqID0gMUw7CgkJCWxldCBicmVhayA9IGZhbHNlOwoJCQkobHBbaV0gPSAwTCkuaWZUcnVlIHsKCQkJCWxwW2ldIDo9IGk7CgkJCQlwci5hZGQhKGkpCgkJCX07CgkJCXsKCQkJCWJyZWFrIHwgewoJCQkJCWkgKiBwcltqXSA+IG4KCQkJCX0KCQkJfS53aGlsZUZhbHNlIHsKCQkJCWxwW2kgKiBwcltqXV0gOj0gcHJbal07CgkJCQkocHJbal0gPSBscFtpXSkuaWZUcnVlIHsKCQkJCQlicmVhayA6PSB0cnVlCgkJCQl9OwoJCQkJaiA6PSBqICsgMUwKCQkJfQoJCX07CgkJW2xwLCBwcl0KCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _lp = _List_2(_n, 0n);
    let _pr = [];
    _putInPlace_3(_lp, 1n, 1n);
    _toDo_3(
      2n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _j = 1n;
        let _break = false;
        _ifTrue_2(
          _equalsSign_2(_at_2(_lp, _i), 0n),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(_lp, _i, _i);
            return _addInPlace_2(_pr, _i);
          }, []),
        );
        return _whileFalse_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _verticalLine_2(
              _break,
              sl.annotateFunction(function () {
                /* Statements */
                return _greaterThanSign_2(_asterisk_2(_i, _at_2(_pr, _j)), _n);
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(_lp, _asterisk_2(_i, _at_2(_pr, _j)), _at_2(_pr, _j));
            _ifTrue_2(
              _equalsSign_2(_at_2(_pr, _j), _at_2(_lp, _i)),
              sl.annotateFunction(function () {
                /* Statements */
                return _break = true;
              }, []),
            );
            return _j = _plusSign_2(_j, 1n);
          }, []),
        );
      }, ["i"]),
    );
    return [_lp, _pr];
  }, ["n"]),
], [
  ["liouvilleFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJMUwudG8oc2VsZikuc3VtIHsgOmkgfAoJCQktMUwgXiBpLnByaW1lT21lZ2EKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sum_2(
      _to_2(1n, _self),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _circumflexAccent_2(-1n, _primeOmega_1(_i));
      }, ["i"]),
    );
  }, ["self"]),
], [
  ["liouvilleLambda"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcmltZUZhY3RvcnMuc2l6ZS5pc0V2ZW4uaWYgewoJCQkxTAoJCX0gewoJCQktMUwKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isEven_1(_size_1(_primeFactors_1(_self))),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return -1n;
      }, []),
    );
  }, ["self"]),
], [
  ["luckyNumbers"],
  ["n"],
  "eyA6biB8CgkJbGV0IGwgPSBbMUwsIDNMIC4uIG5dOwoJCWxldCBqID0gMkw7CgkJewoJCQlqIDwgbC5zaXplICYgewoJCQkJbFtqXSA8PSBsLnNpemUKCQkJfQoJCX0ud2hpbGVUcnVlIHsKCQkJbGV0IGkgPSBSYW5nZShsW2pdLCBsLnNpemUsIGxbal0gLSAxTCk7CgkJCWkuY29sbGVjdCB7IDprIHwKCQkJCWwudW5jaGVja2VkUmVtb3ZlQXQoaykKCQkJfTsKCQkJaiA6PSBqICsgMUwKCQl9OwoJCWwKCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _l = _listThenTo_3(1n, 3n, _n);
    let _j = 2n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _lessThanSign_2(_j, _size_1(_l)),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_at_2(_l, _j), _size_1(_l));
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _i = _Range_3(
          _at_2(_l, _j),
          _size_1(_l),
          _hyphenMinus_2(_at_2(_l, _j), 1n),
        );
        _collect_2(
          _i,
          sl.annotateFunction(function (_k) {
            /* Statements */
            return _uncheckedRemoveAt_2(_l, _k);
          }, ["k"]),
        );
        return _j = _plusSign_2(_j, 1n);
      }, []),
    );
    return _l;
  }, ["n"]),
], [
  ["ludicNumbers"],
  ["n"],
  "eyA6biB8CgkJbGV0IHQgPSBbMkwgLi4gbl07CgkJbGV0IHIgPSBbMUxdOwoJCXsKCQkJdC5zaXplID4gMEwKCQl9LndoaWxlVHJ1ZSB7CgkJCWxldCBrID0gdFsxTF07CgkJCXIuYWRkIShrKTsKCQkJdC5yZW1vdmVBdEFsbCEoCgkJCQlSYW5nZSgxTCwgdC5zaXplLCBrKQoJCQkpCgkJfTsKCQlyCgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _t = _listRange_2(2n, _n);
    let _r = [1n];
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_size_1(_t), 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _k = _at_2(_t, 1n);
        _addInPlace_2(_r, _k);
        return _removeAtAllInPlace_2(_t, _Range_3(1n, _size_1(_t), _k));
      }, []),
    );
    return _r;
  }, ["n"]),
], [
  ["mangoldtLambda"],
  ["n"],
  "eyA6biB8CgkJbGV0IHByaW1lRmFjdG9ycyA9IG4uZmFjdG9ySW50ZWdlcjsKCQlsZXQgaXNQcmltZVBvd2VyID0gcHJpbWVGYWN0b3JzLnNpemUgPSAxTCAmIHsKCQkJcHJpbWVGYWN0b3JzWzFdWzFdLmlzUHJpbWUKCQl9OwoJCWlzUHJpbWVQb3dlci5pZiB7CgkJCXByaW1lRmFjdG9yc1sxXVsxXS5sb2cKCQl9IHsKCQkJMEwKCQl9Cgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _primeFactors = _factorInteger_1(_n);
    let _isPrimePower = _ampersand_2(
      _equalsSign_2(_size_1(_primeFactors), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _isPrime_1(_at_2(_at_2(_primeFactors, 1n), 1n));
      }, []),
    );
    return _if_3(
      _isPrimePower,
      sl.annotateFunction(function () {
        /* Statements */
        return _log_1(_at_2(_at_2(_primeFactors, 1n), 1n));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
    );
  }, ["n"]),
], [
  ["mertensFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJMUwudG8oc2VsZikuc3VtIHsgOmsgfAoJCQlrLm1vZWJpdXNNdQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sum_2(
      _to_2(1n, _self),
      sl.annotateFunction(function (_k) {
        /* Statements */
        return _moebiusMu_1(_k);
      }, ["k"]),
    );
  }, ["self"]),
], [
  ["millerRabinPrimalityTest"],
  ["self", "k"],
  "eyA6c2VsZiA6ayB8CgkJd2l0aFJldHVybiB7IDpyZXR1cm4vMSB8CgkJCShzZWxmID0gMUwpLmlmVHJ1ZSB7CgkJCQlmYWxzZS5yZXR1cm4KCQkJfTsKCQkJKHNlbGYgPD0gM0wpLmlmVHJ1ZSB7CgkJCQl0cnVlLnJldHVybgoJCQl9OwoJCQlzZWxmLmlzRXZlbi5pZlRydWUgewoJCQkJZmFsc2UucmV0dXJuCgkJCX07CgkJCWxldCBkID0gc2VsZiAtIDFMOwoJCQlsZXQgcyA9IDBMOwoJCQl7CgkJCQlkIFxcIDJMID0gMEwKCQkJfS53aGlsZVRydWUgewoJCQkJZCA6PSBkIC8vIDJMOwoJCQkJcyA6PSBzICsgMUwKCQkJfTsKCQkJewoJCQkJayA6PSBrIC0gMUw7CgkJCQlrID49IDBMCgkJCX0ud2hpbGVUcnVlIHsKCQkJCWxldCBbYV0gPSBzeXN0ZW0ucmFuZG9tSW50ZWdlcihbMkwsIHNlbGYgLSAyTF0sIFsxTF0pOwoJCQkJbGV0IHggPSAoYSBeIGQpIFxcIHNlbGY7CgkJCQkoeCA9IDFMKS5pZkZhbHNlIHsKCQkJCQlsZXQgciA9IC0xTDsKCQkJCQl7CgkJCQkJCXIgOj0gciArIDFMOwoJCQkJCQlyIDwgcyAmIHsKCQkJCQkJCXggIT0gKHNlbGYgLSAxTCkKCQkJCQkJfQoJCQkJCX0ud2hpbGVUcnVlIHsKCQkJCQkJeCA6PSAoeCBeIDJMKSBcXCBzZWxmCgkJCQkJfTsKCQkJCQkoeCAhPSAoc2VsZiAtIDFMKSkuaWZUcnVlIHsKCQkJCQkJZmFsc2UucmV0dXJuCgkJCQkJfQoJCQkJfQoJCQl9OwoJCQl0cnVlCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _k) {
    /* Statements */
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      ); /* Statements */
      _ifTrue_2(
        _equalsSign_2(_self, 1n),
        sl.annotateFunction(function () {
          /* Statements */
          return _return_1(false);
        }, []),
      );
      _ifTrue_2(
        _lessThanSignEqualsSign_2(_self, 3n),
        sl.annotateFunction(function () {
          /* Statements */
          return _return_1(true);
        }, []),
      );
      _ifTrue_2(
        _isEven_1(_self),
        sl.annotateFunction(function () {
          /* Statements */
          return _return_1(false);
        }, []),
      );
      let _d = _hyphenMinus_2(_self, 1n);
      let _s = 0n;
      _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_reverseSolidusReverseSolidus_2(_d, 2n), 0n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          _d = _solidusSolidus_2(_d, 2n);
          return _s = _plusSign_2(_s, 1n);
        }, []),
      );
      _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          _k = _hyphenMinus_2(_k, 1n);
          return _greaterThanSignEqualsSign_2(_k, 0n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          let __SplVar1 = _assertIsOfSize_2(
            _randomInteger_3(_system, [2n, _hyphenMinus_2(_self, 2n)], [1n]),
            1n,
          );
          let _a = _at_2(__SplVar1, 1n);
          let _x = _reverseSolidusReverseSolidus_2(
            _circumflexAccent_2(_a, _d),
            _self,
          );
          return _ifFalse_2(
            _equalsSign_2(_x, 1n),
            sl.annotateFunction(function () {
              /* Statements */
              let _r = -1n;
              _whileTrue_2(
                sl.annotateFunction(function () {
                  /* Statements */
                  _r = _plusSign_2(_r, 1n);
                  return _ampersand_2(
                    _lessThanSign_2(_r, _s),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _exclamationMarkEqualsSign_2(
                        _x,
                        _hyphenMinus_2(_self, 1n),
                      );
                    }, []),
                  );
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _x = _reverseSolidusReverseSolidus_2(
                    _circumflexAccent_2(_x, 2n),
                    _self,
                  );
                }, []),
              );
              return _ifTrue_2(
                _exclamationMarkEqualsSign_2(_x, _hyphenMinus_2(_self, 1n)),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _return_1(false);
                }, []),
              );
            }, []),
          );
        }, []),
      );
      return true;
    }, ["return/1"]));
  }, ["self", "k"]),
], [
  ["moebiusMu"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1NxdWFyZUZyZWUuaWYgewoJCQlzZWxmLmxpb3V2aWxsZUxhbWJkYQoJCX0gewoJCQkwTAoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isSquareFree_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _liouvilleLambda_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
    );
  }, ["self"]),
], [
  ["nearestPrime"],
  ["n"],
  "eyA6biB8CgkJKG4gPD0gMkwpLmlmIHsKCQkJMkwKCQl9IHsKCQkJbGV0IGEgPSBuLm5leHRQcmltZTsKCQkJbGV0IGIgPSAoYS5wcmltZVBpIC0gMUwpLnByaW1lOwoJCQkoYSA8ICgyTCAqIG4gLSBiKSkuaWYgewoJCQkJYQoJCQl9IHsKCQkJCWIKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _lessThanSignEqualsSign_2(_n, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return 2n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _nextPrime_1(_n);
        let _b = _prime_1(_hyphenMinus_2(_primePi_1(_a), 1n));
        return _if_3(
          _lessThanSign_2(_a, _hyphenMinus_2(_asterisk_2(2n, _n), _b)),
          sl.annotateFunction(function () {
            /* Statements */
            return _a;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _b;
          }, []),
        );
      }, []),
    );
  }, ["n"]),
], [
  ["nextPrime"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJbGV0IHMgPSBrLnNpZ247CgkJbGV0IG0gPSBzLmNhc2VPZigKCQkJWwoJCQkJMUwgLT4geyBuLm5leHRQcmltZSB9LAoJCQkJLTFMIC0+IHsgbi5wcmV2aW91c1ByaW1lIH0KCQkJXQoJCSk7CgkJKGsuYWJzID0gMUwpLmlmIHsKCQkJbQoJCX0gewoJCQltLm5leHRQcmltZShrIC0gcykKCQl9Cgl9",
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    let _s = _sign_1(_k);
    let _m = _caseOf_2(_s, [
      _hyphenMinusGreaterThanSign_2(
        1n,
        sl.annotateFunction(function () {
          /* Statements */
          return _nextPrime_1(_n);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        -1n,
        sl.annotateFunction(function () {
          /* Statements */
          return _previousPrime_1(_n);
        }, []),
      ),
    ]);
    return _if_3(
      _equalsSign_2(_abs_1(_k), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _m;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _nextPrime_2(_m, _hyphenMinus_2(_k, _s));
      }, []),
    );
  }, ["n", "k"]),
], [
  ["nextPrime"],
  ["n"],
  "eyA6biB8CgkJKG4gPCAyTCkuaWYgewoJCQkyTAoJCX0gewoJCQluIDo9IG4uZmxvb3IgKyAxTDsKCQkJbi5pc0V2ZW4uaWZUcnVlIHsKCQkJCW4gOj0gbiArIDFMCgkJCX07CgkJCXsKCQkJCW4uaXNQcmltZQoJCQl9LndoaWxlRmFsc2UgewoJCQkJbiA6PSBuICsgMkwKCQkJfTsKCQkJbgoJCX0KCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_n, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return 2n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _n = _plusSign_2(_floor_1(_n), 1n);
        _ifTrue_2(
          _isEven_1(_n),
          sl.annotateFunction(function () {
            /* Statements */
            return _n = _plusSign_2(_n, 1n);
          }, []),
        );
        _whileFalse_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _isPrime_1(_n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _n = _plusSign_2(_n, 2n);
          }, []),
        );
        return _n;
      }, []),
    );
  }, ["n"]),
], [
  ["nonPrime"],
  ["n"],
  "eyA6biB8CgkJeyA6eCB8CgkJCW4gKyB4LnByaW1lUGkgKyAxTAoJCX0uZml4ZWRQb2ludChuKQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _fixedPoint_2(
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _plusSign_2(_plusSign_2(_n, _primePi_1(_x)), 1n);
      }, ["x"]),
      _n,
    );
  }, ["n"]),
], [
  ["previousPrime"],
  ["n"],
  "eyA6biB8CgkJKG4gPD0gM0wpLmlmIHsKCQkJKG4gPSAzTCkuaWYgewoJCQkJMkwKCQkJfSB7CgkJCQluLmVycm9yKCdwcmV2aW91c1ByaW1lJykKCQkJfQoJCX0gewoJCQluIDo9IG4uY2VpbGluZyAtIDFMOwoJCQluLmlzRXZlbi5pZlRydWUgewoJCQkJbiA6PSBuIC0gMUwKCQkJfTsKCQkJewoJCQkJbi5pc1ByaW1lCgkJCX0ud2hpbGVGYWxzZSB7CgkJCQluIDo9IG4gLSAyTAoJCQl9OwoJCQluCgkJfQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _lessThanSignEqualsSign_2(_n, 3n),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_n, 3n),
          sl.annotateFunction(function () {
            /* Statements */
            return 2n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_n, "previousPrime");
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _n = _hyphenMinus_2(_ceiling_1(_n), 1n);
        _ifTrue_2(
          _isEven_1(_n),
          sl.annotateFunction(function () {
            /* Statements */
            return _n = _hyphenMinus_2(_n, 1n);
          }, []),
        );
        _whileFalse_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _isPrime_1(_n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _n = _hyphenMinus_2(_n, 2n);
          }, []),
        );
        return _n;
      }, []),
    );
  }, ["n"]),
], [
  ["prime"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1Bvc2l0aXZlLmlmIHsKCQkJbGV0IHByaW1lc0xpc3QgPSBzeXN0ZW0uY2FjaGVkUHJpbWVzTGlzdEV4dGVuZGVkVG9JbmRleChzZWxmKTsKCQkJcHJpbWVzTGlzdFtzZWxmXQoJCX0gewoJCQlzZWxmLmVycm9yKCdwcmltZT8nKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isPositive_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let _primesList = _cachedPrimesListExtendedToIndex_2(_system, _self);
        return _at_2(_primesList, _self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "prime?");
      }, []),
    );
  }, ["self"]),
], [
  ["primeBalance"],
  ["n"],
  "eyA6biB8CgkJbGV0IGsgPSBuLnByaW1lUGk7CgkJbGV0IGEgPSAoayAtIDFMKS5wcmltZTsKCQlsZXQgYiA9IChrICsgMUwpLnByaW1lOwoJCShuIC0gYSkgPD0+IChiIC0gbikKCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _k = _primePi_1(_n);
    let _a = _prime_1(_hyphenMinus_2(_k, 1n));
    let _b = _prime_1(_plusSign_2(_k, 1n));
    return _lessThanSignEqualsSignGreaterThanSign_2(
      _hyphenMinus_2(_n, _a),
      _hyphenMinus_2(_b, _n),
    );
  }, ["n"]),
], [
  ["primeDistance"],
  ["n"],
  "eyA6biB8CgkJKG4gLSBuLm5lYXJlc3RQcmltZSkuYWJzCgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _abs_1(_hyphenMinus_2(_n, _nearestPrime_1(_n)));
  }, ["n"]),
], [
  ["primeDivisors"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mYWN0b3JJbnRlZ2VyLmNvbHVtbigxKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _column_2(_factorInteger_1(_self), 1n);
  }, ["self"]),
], [
  ["primeFactorization"],
  ["self"],
  "eyA6c2VsZiB8CgkJTXVsdGlzZXQoc2VsZi5wcmltZUZhY3RvcnMsID09KQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Multiset_2(_primeFactors_1(_self), _equalsSignEqualsSign_2);
  }, ["self"]),
], [
  ["primeFactors"],
  ["self", "rule"],
  "eyA6c2VsZiA6cnVsZSB8CgkJbGV0IGkgPSBJbnRlZ2VyKHNlbGYpOwoJCXJ1bGUuY2FzZU9mKAoJCQlbCgkJCQknRXh0ZW5kZWQnIC0+IHsKCQkJCQkoaSA8IDApLmlmIHsKCQkJCQkJbGV0IGZhY3RvcnMgPSBpLm5lZ2F0ZS5wcmltZUZhY3RvcnM7CgkJCQkJCWZhY3RvcnMuYWRkRmlyc3QhKC0xTCk7CgkJCQkJCWZhY3RvcnMKCQkJCQl9IHsKCQkJCQkJKGkgPCAyKS5pZiB7CgkJCQkJCQlbc2VsZl0KCQkJCQkJfSB7CgkJCQkJCQlpLnVuY2hlY2tlZFByaW1lRmFjdG9ycwoJCQkJCQl9CgkJCQkJfQoJCQkJfSwKCQkJCSdTdGFuZGFyZCcgLT4gewoJCQkJCWkucHJpbWVGYWN0b3JzCgkJCQl9CgkJCV0KCQkpCgl9",
  sl.annotateFunction(function (_self, _rule) {
    /* Statements */
    let _i = _Integer_1(_self);
    return _caseOf_2(_rule, [
      _hyphenMinusGreaterThanSign_2(
        "Extended",
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _lessThanSign_2(_i, 0n),
            sl.annotateFunction(function () {
              /* Statements */
              let _factors = _primeFactors_1(_negate_1(_i));
              _addFirstInPlace_2(_factors, -1n);
              return _factors;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _if_3(
                _lessThanSign_2(_i, 2n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return [_self];
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _uncheckedPrimeFactors_1(_i);
                }, []),
              );
            }, []),
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Standard",
        sl.annotateFunction(function () {
          /* Statements */
          return _primeFactors_1(_i);
        }, []),
      ),
    ]);
  }, ["self", "rule"]),
], [
  ["primeFactors"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hc3NlcnRJc1Bvc2l0aXZlSW50ZWdlcigncHJpbWVGYWN0b3JzJyk7CgkJKHNlbGYgPCAyKS5pZiB7CgkJCVtdCgkJfSB7CgkJCXNlbGYudW5jaGVja2VkUHJpbWVGYWN0b3JzCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _assertIsPositiveInteger_2(_self, "primeFactors");
    return _if_3(
      _lessThanSign_2(_self, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return [];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedPrimeFactors_1(_self);
      }, []),
    );
  }, ["self"]),
], [
  ["primeFactorsTrialDivision"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBJbnRlZ2VyKHNlbGYpOwoJCWxldCBtID0gM0w7CgkJbGV0IGFuc3dlciA9IFtdOwoJCXsKCQkJbiAlIDJMID0gMAoJCX0ud2hpbGVUcnVlIHsKCQkJYW5zd2VyLmFkZCEoMkwpOwoJCQluIDo9IG4gLy8gMkwKCQl9OwoJCXsKCQkJbSAqIG0gPD0gbgoJCX0ud2hpbGVUcnVlIHsKCQkJKG4gJSBtID0gMCkuaWYgewoJCQkJYW5zd2VyLmFkZCEobSk7CgkJCQluIDo9IG4gLy8gbQoJCQl9IHsKCQkJCW0gOj0gbSArIDJMCgkJCX0KCQl9OwoJCShuICE9IDFMKS5pZlRydWUgewoJCQlhbnN3ZXIuYWRkIShuKQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _Integer_1(_self);
    let _m = 3n;
    let _answer = [];
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_percentSign_2(_n, 2n), 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_answer, 2n);
        return _n = _solidusSolidus_2(_n, 2n);
      }, []),
    );
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSignEqualsSign_2(_asterisk_2(_m, _m), _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_percentSign_2(_n, _m), 0n),
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(_answer, _m);
            return _n = _solidusSolidus_2(_n, _m);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _m = _plusSign_2(_m, 2n);
          }, []),
        );
      }, []),
    );
    _ifTrue_2(
      _exclamationMarkEqualsSign_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _addInPlace_2(_answer, _n);
      }, []),
    );
    return _answer;
  }, ["self"]),
], [
  ["primeFactorsWheel"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBJbnRlZ2VyKHNlbGYpOwoJCWxldCBpbmMgPSBbNEwgMkwgNEwgMkwgNEwgNkwgMkwgNkxdOwoJCWxldCBmYWN0b3JzID0gW107CgkJbGV0IGsgPSA3TDsKCQlsZXQgaSA9IDE7CgkJewoJCQlkaXZpc2libGUobiwgMkwpCgkJfS53aGlsZVRydWUgewoJCQlmYWN0b3JzLmFkZCEoMkwpOwoJCQluIDo9IG4gLy8gMkwKCQl9OwoJCXsKCQkJZGl2aXNpYmxlKG4sIDNMKQoJCX0ud2hpbGVUcnVlIHsKCQkJZmFjdG9ycy5hZGQhKDNMKTsKCQkJbiA6PSBuIC8vIDNMCgkJfTsKCQl7CgkJCWRpdmlzaWJsZShuLCA1TCkKCQl9LndoaWxlVHJ1ZSB7CgkJCWZhY3RvcnMuYWRkISg1TCk7CgkJCW4gOj0gbiAvLyA1TAoJCX07CgkJewoJCQlrICogayA8PSBuCgkJfS53aGlsZVRydWUgewoJCQlkaXZpc2libGUobiwgaykuaWYgewoJCQkJZmFjdG9ycy5hZGQhKGspOwoJCQkJbiA6PSBuIC8vIGsKCQkJfSB7CgkJCQlrIDo9IGsgKyBpbmNbaV07CgkJCQlpIDo9IChpIDwgOCkuaWYgeyBpICsgMSB9IHsgMSB9CgkJCX0KCQl9OwoJCShuID4gMUwpLmlmVHJ1ZSB7CgkJCWZhY3RvcnMuYWRkIShuKQoJCX07CgkJZmFjdG9ycwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _Integer_1(_self);
    let _inc = [4n, 2n, 4n, 2n, 4n, 6n, 2n, 6n];
    let _factors = [];
    let _k = 7n;
    let _i = 1n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _divisible_2(_n, 2n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_factors, 2n);
        return _n = _solidusSolidus_2(_n, 2n);
      }, []),
    );
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _divisible_2(_n, 3n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_factors, 3n);
        return _n = _solidusSolidus_2(_n, 3n);
      }, []),
    );
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _divisible_2(_n, 5n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_factors, 5n);
        return _n = _solidusSolidus_2(_n, 5n);
      }, []),
    );
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSignEqualsSign_2(_asterisk_2(_k, _k), _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _divisible_2(_n, _k),
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(_factors, _k);
            return _n = _solidusSolidus_2(_n, _k);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _k = _plusSign_2(_k, _at_2(_inc, _i));
            return _i = _if_3(
              _lessThanSign_2(_i, 8n),
              sl.annotateFunction(function () {
                /* Statements */
                return _plusSign_2(_i, 1n);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return 1n;
              }, []),
            );
          }, []),
        );
      }, []),
    );
    _ifTrue_2(
      _greaterThanSign_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _addInPlace_2(_factors, _n);
      }, []),
    );
    return _factors;
  }, ["self"]),
], [
  ["primeGap"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgKyAxKS5wcmltZSAtIHNlbGYucHJpbWUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _hyphenMinus_2(_prime_1(_plusSign_2(_self, 1n)), _prime_1(_self));
  }, ["self"]),
], [
  ["primeLimit"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgPCAyKS5pZiB7CgkJCTAKCQl9IHsKCQkJc2VsZi51bmNoZWNrZWRQcmltZUZhY3RvcnMubWF4CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_self, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _max_1(_uncheckedPrimeFactors_1(_self));
      }, []),
    );
  }, ["self"]),
], [
  ["primeNu"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcmltZUZhY3Rvcml6YXRpb24udmFsdWVzQW5kQ291bnRzLnNpemUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_valuesAndCounts_1(_primeFactorization_1(_self)));
  }, ["self"]),
], [
  ["primeOmega"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcmltZUZhY3RvcnMuc2l6ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_primeFactors_1(_self));
  }, ["self"]),
], [
  ["primePi"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IDBMOwoJCXNlbGYuZmxvb3Iud2hlZWxTaWV2ZURvIHsgOnVudXNlZEl0ZW0gfAoJCQlhbnN3ZXIgOj0gYW5zd2VyICsgMUwKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = 0n;
    _wheelSieveDo_2(
      _floor_1(_self),
      sl.annotateFunction(function (_unusedItem) {
        /* Statements */
        return _answer = _plusSign_2(_answer, 1n);
      }, ["unusedItem"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["primeSignature"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc09uZS5pZiB7CgkJCVtdCgkJfSB7CgkJCXNlbGYuZmFjdG9ySW50ZWdlci5jb2x1bW4oMikuc29ydChpc0dyZWF0ZXIvMikKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isOne_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return [];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _sort_2(_column_2(_factorInteger_1(_self), 2n), _isGreater_2);
      }, []),
    );
  }, ["self"]),
], [
  ["primesBetween"],
  ["iMin", "iMax"],
  "eyA6aU1pbiA6aU1heCB8CgkJbGV0IHN0YXJ0SW5kZXggPSBpTWluLmlzUHJpbWUuaWYgewoJCQlpTWluLmluZGV4T2ZQcmltZQoJCX0gewoJCQlpTWluLm5leHRQcmltZS5pbmRleE9mUHJpbWUKCQl9OwoJCXN5c3RlbS5jYWNoZWRQcmltZXNMaXN0LmNvcHlGcm9tVG8oCgkJCXN0YXJ0SW5kZXgsCgkJCWlNYXgubmV4dFByaW1lLmluZGV4T2ZQcmltZSAtIDFMCgkJKQoJfQ==",
  sl.annotateFunction(function (_iMin, _iMax) {
    /* Statements */
    let _startIndex = _if_3(
      _isPrime_1(_iMin),
      sl.annotateFunction(function () {
        /* Statements */
        return _indexOfPrime_1(_iMin);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _indexOfPrime_1(_nextPrime_1(_iMin));
      }, []),
    );
    return _copyFromTo_3(
      _cachedPrimesList_1(_system),
      _startIndex,
      _hyphenMinus_2(_indexOfPrime_1(_nextPrime_1(_iMax)), 1n),
    );
  }, ["iMin", "iMax"]),
], [
  ["primesList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtCgkJLmNhY2hlZFByaW1lc0xpc3RFeHRlbmRlZFRvSW5kZXgoc2VsZikKCQkudGFrZShzZWxmKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _take_2(_cachedPrimesListExtendedToIndex_2(_system, _self), _self);
  }, ["self"]),
], [
  ["primesUpTo"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGEgPSBzZWxmLm5leHRQcmltZTsKCQlsZXQgYiA9IGEuaW5kZXhPZlByaW1lIC0gMUw7CgkJbGV0IGMgPSBzeXN0ZW0uY2FjaGVkUHJpbWVzTGlzdDsKCQljLmNvcHlGcm9tVG8oMSwJYikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _nextPrime_1(_self);
    let _b = _hyphenMinus_2(_indexOfPrime_1(_a), 1n);
    let _c = _cachedPrimesList_1(_system);
    return _copyFromTo_3(_c, 1n, _b);
  }, ["self"]),
], [
  ["primesUpToDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBrID0gc2VsZi5uZXh0UHJpbWUuaW5kZXhPZlByaW1lIC0gMUw7CgkJbGV0IHByaW1lc0xpc3QgPSBzeXN0ZW0uY2FjaGVkUHJpbWVzTGlzdEV4dGVuZGVkVG9JbmRleChrKTsKCQkxTC50b0RvKGspIHsgOmluZGV4IHwKCQkJYUZ1bmN0aW9uKHByaW1lc0xpc3RbaW5kZXhdKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    let _k = _hyphenMinus_2(_indexOfPrime_1(_nextPrime_1(_self)), 1n);
    let _primesList = _cachedPrimesListExtendedToIndex_2(_system, _k);
    return _toDo_3(
      1n,
      _k,
      sl.annotateFunction(function (_index) {
        /* Statements */
        return _aFunction_1(_at_2(_primesList, _index));
      }, ["index"]),
    );
  }, ["self", "aFunction/1"]),
], [
  ["primitiveRootList"],
  ["n"],
  "eyA6biB8CgkJbGV0IGUgPSBuLmV1bGVyUGhpOwoJCWxldCBwID0gZS5wcmltZUZhY3RvcnM7CgkJMUwudG8obiAtIDFMKS5zZWxlY3QgeyA6ZyB8CgkJCWcuaXNDb3ByaW1lKG4pCgkJfS5zZWxlY3QgeyA6ZyB8CgkJCXAuY29sbGVjdCB7IDppIHwKCQkJCWcucG93ZXJNb2QoZSAvIGksIG4pCgkJCX0uYWxsU2F0aXNmeSB7IDptIHwKCQkJCW0gPiAxTAoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _e = _eulerPhi_1(_n);
    let _p = _primeFactors_1(_e);
    return _select_2(
      _select_2(
        _to_2(1n, _hyphenMinus_2(_n, 1n)),
        sl.annotateFunction(function (_g) {
          /* Statements */
          return _isCoprime_2(_g, _n);
        }, ["g"]),
      ),
      sl.annotateFunction(function (_g) {
        /* Statements */
        return _allSatisfy_2(
          _collect_2(
            _p,
            sl.annotateFunction(function (_i) {
              /* Statements */
              return _powerMod_3(_g, _solidus_2(_e, _i), _n);
            }, ["i"]),
          ),
          sl.annotateFunction(function (_m) {
            /* Statements */
            return _greaterThanSign_2(_m, 1n);
          }, ["m"]),
        );
      }, ["g"]),
    );
  }, ["n"]),
], [
  ["primorial"],
  ["n"],
  "eyA6biB8CgkJMUwudG8obikucHJvZHVjdChwcmltZS8xKQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _product_2(_to_2(1n, _n), _prime_1);
  }, ["n"]),
], [
  ["radical"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcmltZURpdmlzb3JzLnByb2R1Y3QKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _product_1(_primeDivisors_1(_self));
  }, ["self"]),
], [
  ["sieveOfAtkin"],
  ["limit"],
  "eyA6bGltaXQgfAoJCWxldCBwID0gW107CgkJbGltaXQuc2lldmVPZkF0a2luRG8geyA6aSB8CgkJCXAuYWRkIShpKQoJCX07CgkJcAoJfQ==",
  sl.annotateFunction(function (_limit) {
    /* Statements */
    let _p = [];
    _sieveOfAtkinDo_2(
      _limit,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _addInPlace_2(_p, _i);
      }, ["i"]),
    );
    return _p;
  }, ["limit"]),
], [
  ["sieveOfAtkinDo"],
  ["limit", "aFunction/1"],
  "eyA6bGltaXQgOmFGdW5jdGlvbi8xIHwKCQlsZXQgYSA9IExpc3QobGltaXQgKyAxLCBmYWxzZSk7CgkJbGV0IGsgPSBsaW1pdC5pbnRlZ2VyU3F1YXJlUm9vdDsKCQkobGltaXQgPiAyKS5pZlRydWUgewoJCQlhWzJdIDo9IHRydWUKCQl9OwoJCShsaW1pdCA+IDMpLmlmVHJ1ZSB7CgkJCWFbM10gOj0gdHJ1ZQoJCX07CgkJMS50b0RvKGspIHsgOnggfAoJCQkxLnRvRG8oaykgeyA6eSB8CgkJCQlsZXQgbiA9ICg0ICogeCAqIHgpICsgKHkgKiB5KTsKCQkJCShuIDw9IGxpbWl0ICYgeyBuICUgMTIgPSAxIHwgeyBuICUgMTIgPSA1IH0gfSkuaWZUcnVlIHsKCQkJCQlhW25dIDo9IGFbbl0ubm90CgkJCQl9OwoJCQkJbiA6PSAoMyAqIHggKiB4KSArICh5ICogeSk7CgkJCQkobiA8PSBsaW1pdCAmIHsgbiAlIDEyID0gNyB9KS5pZlRydWUgewoJCQkJCWFbbl0gOj0gYVtuXS5ub3QKCQkJCX07CgkJCQluIDo9ICgzICogeCAqIHgpIC0gKHkgKiB5KTsKCQkJCSh4ID4geSAmIHsgbiA8PSBsaW1pdCAmIHsgbiAlIDEyID0gMTEgfSB9KS5pZlRydWUgewoJCQkJCWFbbl0gOj0gYVtuXS5ub3QKCQkJCX0KCQkJfQoJCX07CgkJNS50b0RvKGspIHsgOmkgfAoJCQlhW2ldLmlmVHJ1ZSB7CgkJCQkoaSAqIGkpLnRvQnlEbyhsaW1pdCwgaSAqIGkpIHsgOmogfAoJCQkJCWFbal0gOj0gZmFsc2UKCQkJCX0KCQkJfQoJCX07CgkJMi50b0RvKGxpbWl0KSB7IDppIHwKCQkJYVtpXS5pZlRydWUgewoJCQkJYUZ1bmN0aW9uKGkpCgkJCX0KCQl9OwoJCW5pbAoJfQ==",
  sl.annotateFunction(function (_limit, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _limit, _aFunction_1",
    ); /* Statements */
    let _a = _List_2(_plusSign_2(_limit, 1n), false);
    let _k = _integerSquareRoot_1(_limit);
    _ifTrue_2(
      _greaterThanSign_2(_limit, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _putInPlace_3(_a, 2n, true);
      }, []),
    );
    _ifTrue_2(
      _greaterThanSign_2(_limit, 3n),
      sl.annotateFunction(function () {
        /* Statements */
        return _putInPlace_3(_a, 3n, true);
      }, []),
    );
    _toDo_3(
      1n,
      _k,
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _toDo_3(
          1n,
          _k,
          sl.annotateFunction(function (_y) {
            /* Statements */
            let _n = _plusSign_2(
              _asterisk_2(_asterisk_2(4n, _x), _x),
              _asterisk_2(_y, _y),
            );
            _ifTrue_2(
              _ampersand_2(
                _lessThanSignEqualsSign_2(_n, _limit),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _verticalLine_2(
                    _equalsSign_2(_percentSign_2(_n, 12n), 1n),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _equalsSign_2(_percentSign_2(_n, 12n), 5n);
                    }, []),
                  );
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(_a, _n, _not_1(_at_2(_a, _n)));
              }, []),
            );
            _n = _plusSign_2(
              _asterisk_2(_asterisk_2(3n, _x), _x),
              _asterisk_2(_y, _y),
            );
            _ifTrue_2(
              _ampersand_2(
                _lessThanSignEqualsSign_2(_n, _limit),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _equalsSign_2(_percentSign_2(_n, 12n), 7n);
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(_a, _n, _not_1(_at_2(_a, _n)));
              }, []),
            );
            _n = _hyphenMinus_2(
              _asterisk_2(_asterisk_2(3n, _x), _x),
              _asterisk_2(_y, _y),
            );
            return _ifTrue_2(
              _ampersand_2(
                _greaterThanSign_2(_x, _y),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _ampersand_2(
                    _lessThanSignEqualsSign_2(_n, _limit),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _equalsSign_2(_percentSign_2(_n, 12n), 11n);
                    }, []),
                  );
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(_a, _n, _not_1(_at_2(_a, _n)));
              }, []),
            );
          }, ["y"]),
        );
      }, ["x"]),
    );
    _toDo_3(
      5n,
      _k,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _ifTrue_2(
          _at_2(_a, _i),
          sl.annotateFunction(function () {
            /* Statements */
            return _toByDo_4(
              _asterisk_2(_i, _i),
              _limit,
              _asterisk_2(_i, _i),
              sl.annotateFunction(function (_j) {
                /* Statements */
                return _putInPlace_3(_a, _j, false);
              }, ["j"]),
            );
          }, []),
        );
      }, ["i"]),
    );
    _toDo_3(
      2n,
      _limit,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _ifTrue_2(
          _at_2(_a, _i),
          sl.annotateFunction(function () {
            /* Statements */
            return _aFunction_1(_i);
          }, []),
        );
      }, ["i"]),
    );
    return null;
  }, ["limit", "aFunction/1"]),
], [
  ["sieveOfEratosthenes"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYuc2lldmVPZkVyYXRvc3RoZW5lc0RvIHsgOmVhY2ggfAoJCQlhbnN3ZXIuYWRkIShlYWNoKQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _sieveOfEratosthenesDo_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _each);
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["sieveOfEratosthenesDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBzaXplID0gc2VsZjsKCQlsZXQgZmxhZ3MgPSBMaXN0KHNpemUsIHRydWUpOwoJCTIudG9EbyhzaXplKSB7IDppIHwKCQkJZmxhZ3NbaSAtIDFdLmlmVHJ1ZSB7CgkJCQlsZXQgayA9IGkgKyBpOwoJCQkJYUZ1bmN0aW9uKGkpOwoJCQkJewoJCQkJCWsgPD0gc2l6ZQoJCQkJfS53aGlsZVRydWUgewoJCQkJCWZsYWdzW2sgLSAxXSA6PSBmYWxzZTsKCQkJCQlrIDo9IGsgKyBpCgkJCQl9CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    let _size = _self;
    let _flags = _List_2(_size, true);
    return _toDo_3(
      2n,
      _size,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _ifTrue_2(
          _at_2(_flags, _hyphenMinus_2(_i, 1n)),
          sl.annotateFunction(function () {
            /* Statements */
            let _k = _plusSign_2(_i, _i);
            _aFunction_1(_i);
            return _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _lessThanSignEqualsSign_2(_k, _size);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _putInPlace_3(_flags, _hyphenMinus_2(_k, 1n), false);
                return _k = _plusSign_2(_k, _i);
              }, []),
            );
          }, []),
        );
      }, ["i"]),
    );
  }, ["self", "aFunction/1"]),
], [
  ["sieveOfPritchard"],
  ["limit"],
  "eyA6bGltaXQgfAoJCWxldCBpdGVtQWZ0ZXIgPSB7IDpjIDp4IHwKCQkJbGV0IGkgPSBjLmluZGV4T2YoeCk7CgkJCWNbaSArIDFdCgkJfTsKCQlsZXQgaXRlbUJlZm9yZSA9IHsgOmMgOnggfAoJCQlsZXQgaSA9IGMuaW5kZXhPZih4KTsKCQkJY1tpIC0gMV0KCQl9OwoJCWxldCBleHRlbmQgPSB7IDpjIDptIDpuIHwKCQkJbGV0IHcgPSAxOwoJCQlsZXQgeCA9IG0gKyAxOwoJCQl7IHggPD0gbiB9LndoaWxlVHJ1ZSB7CgkJCQljLmFkZCEoeCk7CgkJCQl3IDo9IGMuaXRlbUFmdGVyKHcpOwoJCQkJeCA6PSBtICsgdwoJCQl9CgkJfTsKCQlsZXQgZGVsZXRlTXVsdGlwbGVzID0geyA6YSA6bSA6cCB8CgkJCWxldCB3ID0gcDsKCQkJeyBwICogdyA8PSBtIH0ud2hpbGVUcnVlIHsKCQkJCXcgOj0gYS5pdGVtQWZ0ZXIodykKCQkJfTsKCQkJeyB3ID4gMSB9LndoaWxlVHJ1ZSB7CgkJCQl3IDo9IGEuaXRlbUJlZm9yZSh3KTsKCQkJCWEucmVtb3ZlIShwICogdykKCQkJfQoJCX07CgkJKGxpbWl0IDwgMikuaWYgewoJCQlbXQoJCX0gewoJCQlsZXQgayA9IDE7CgkJCWxldCB3TGlzdCA9IFNvcnRlZExpc3QoWzFdKTsKCQkJbGV0IGxlbmd0aCA9IDI7CgkJCWxldCBwID0gMzsKCQkJbGV0IHBMaXN0ID0gU29ydGVkTGlzdChbMl0pOwoJCQl7IHAuc3F1YXJlIDw9IGxpbWl0fS53aGlsZVRydWUgewoJCQkJKGxlbmd0aCA8IGxpbWl0KS5pZlRydWUgewoJCQkJCWxldCBuID0gbGltaXQubWluKHAgKiBsZW5ndGgpOwoJCQkJCWV4dGVuZCh3TGlzdCwgbGVuZ3RoLCBuKTsKCQkJCQlsZW5ndGggOj0gbgoJCQkJfTsKCQkJCWRlbGV0ZU11bHRpcGxlcyh3TGlzdCwgbGVuZ3RoLCBwKTsKCQkJCXBMaXN0LmFkZCEocCk7CgkJCQlrIDo9IGsgKyAxOwoJCQkJcCA6PSB3TGlzdC5pdGVtQWZ0ZXIoMSkKCQkJfTsKCQkJKGxlbmd0aCA8IGxpbWl0KS5pZlRydWUgewoJCQkJZXh0ZW5kKHdMaXN0LCBsZW5ndGgsIGxpbWl0KQoJCQl9OwoJCQlwTGlzdC5hZGRBbGwhKHdMaXN0KTsKCQkJcExpc3QucmVtb3ZlISgxKTsKCQkJcExpc3QuY29sbGVjdGlvbgoJCX0KCX0=",
  sl.annotateFunction(function (_limit) {
    /* Statements */
    let _itemAfter_2 = sl.annotateFunction(function (_c, _x) {
      /* Statements */
      let _i = _indexOf_2(_c, _x);
      return _at_2(_c, _plusSign_2(_i, 1n));
    }, ["c", "x"]);
    sl.splArityCheck(_itemAfter_2, 2, "Initializer: _itemAfter_2");
    let _itemBefore_2 = sl.annotateFunction(function (_c, _x) {
      /* Statements */
      let _i = _indexOf_2(_c, _x);
      return _at_2(_c, _hyphenMinus_2(_i, 1n));
    }, ["c", "x"]);
    sl.splArityCheck(_itemBefore_2, 2, "Initializer: _itemBefore_2");
    let _extend_3 = sl.annotateFunction(function (_c, _m, _n) {
      /* Statements */
      let _w = 1n;
      let _x = _plusSign_2(_m, 1n);
      return _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _lessThanSignEqualsSign_2(_x, _n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          _addInPlace_2(_c, _x);
          _w = _itemAfter_2(_c, _w);
          return _x = _plusSign_2(_m, _w);
        }, []),
      );
    }, ["c", "m", "n"]);
    sl.splArityCheck(_extend_3, 3, "Initializer: _extend_3");
    let _deleteMultiples_3 = sl.annotateFunction(function (_a, _m, _p) {
      /* Statements */
      let _w = _p;
      _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _lessThanSignEqualsSign_2(_asterisk_2(_p, _w), _m);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _w = _itemAfter_2(_a, _w);
        }, []),
      );
      return _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _greaterThanSign_2(_w, 1n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          _w = _itemBefore_2(_a, _w);
          return _removeInPlace_2(_a, _asterisk_2(_p, _w));
        }, []),
      );
    }, ["a", "m", "p"]);
    sl.splArityCheck(_deleteMultiples_3, 3, "Initializer: _deleteMultiples_3");
    return _if_3(
      _lessThanSign_2(_limit, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return [];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _k = 1n;
        let _wList = _SortedList_1([1n]);
        let _length = 2n;
        let _p = 3n;
        let _pList = _SortedList_1([2n]);
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_square_1(_p), _limit);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _ifTrue_2(
              _lessThanSign_2(_length, _limit),
              sl.annotateFunction(function () {
                /* Statements */
                let _n = _min_2(_limit, _asterisk_2(_p, _length));
                _extend_3(_wList, _length, _n);
                return _length = _n;
              }, []),
            );
            _deleteMultiples_3(_wList, _length, _p);
            _addInPlace_2(_pList, _p);
            _k = _plusSign_2(_k, 1n);
            return _p = _itemAfter_2(_wList, 1n);
          }, []),
        );
        _ifTrue_2(
          _lessThanSign_2(_length, _limit),
          sl.annotateFunction(function () {
            /* Statements */
            return _extend_3(_wList, _length, _limit);
          }, []),
        );
        _addAllInPlace_2(_pList, _wList);
        _removeInPlace_2(_pList, 1n);
        return _collection_1(_pList);
      }, []),
    );
  }, ["limit"]),
], [
  ["sieveOfSundaram"],
  ["n"],
  "eyA6biB8CgkJbGV0IGsgPSAobiAtIDMpIC8vIDIgKyAxOwoJCWxldCB6ID0gTGlzdChrLCB0cnVlKTsKCQlsZXQgbSA9IChpbnRlZ2VyU3F1YXJlUm9vdChuKSAtIDMpIC8vIDIgKyAxOwoJCWxldCBhID0gWzJdOwoJCTAudG9EbyhtIC0gMSkgeyA6aSB8CgkJCWxldCBwID0gMiAqIGkgKyAzOwoJCQlsZXQgcyA9ICgocCAqIHApIC0gMykgLy8gMjsKCQkJcy50b0J5RG8oayAtIDEsIHApIHsgOmogfAoJCQkJeltqICsgMV0gOj0gZmFsc2UKCQkJfQoJCX07CgkJei53aXRoSW5kZXhEbyB7IDpiIDppIHwKCQkJYi5pZlRydWUgewoJCQkJYS5hZGQhKGkgLSAxICogMiArIDMpCgkJCX0KCQl9OwoJCWEKCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _k = _plusSign_2(_solidusSolidus_2(_hyphenMinus_2(_n, 3n), 2n), 1n);
    let _z = _List_2(_k, true);
    let _m = _plusSign_2(
      _solidusSolidus_2(_hyphenMinus_2(_integerSquareRoot_1(_n), 3n), 2n),
      1n,
    );
    let _a = [2n];
    _toDo_3(
      0n,
      _hyphenMinus_2(_m, 1n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _p = _plusSign_2(_asterisk_2(2n, _i), 3n);
        let _s = _solidusSolidus_2(_hyphenMinus_2(_asterisk_2(_p, _p), 3n), 2n);
        return _toByDo_4(
          _s,
          _hyphenMinus_2(_k, 1n),
          _p,
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _putInPlace_3(_z, _plusSign_2(_j, 1n), false);
          }, ["j"]),
        );
      }, ["i"]),
    );
    _withIndexDo_2(
      _z,
      sl.annotateFunction(function (_b, _i) {
        /* Statements */
        return _ifTrue_2(
          _b,
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(
              _a,
              _plusSign_2(_asterisk_2(_hyphenMinus_2(_i, 1n), 2n), 3n),
            );
          }, []),
        );
      }, ["b", "i"]),
    );
    return _a;
  }, ["n"]),
], [
  ["uncheckedPrimeFactors"],
  ["self"],
  "eyA6c2VsZiB8CgkJd2l0aFJldHVybiB7IDpyZXR1cm4vMSB8CgkJCWxldCBpbmRleCA9IDFMOwoJCQlsZXQgayA9IEludGVnZXIoc2VsZik7CgkJCWxldCBhbnN3ZXIgPSBbXTsKCQkJewoJCQkJbGV0IHAgPSBpbmRleC5wcmltZTsKCQkJCXsKCQkJCQlrICUgcCA9IDAKCQkJCX0ud2hpbGVUcnVlIHsKCQkJCQlhbnN3ZXIuYWRkIShwKTsKCQkJCQlrIDo9IGsgLy8gcDsKCQkJCQlrLmlzT25lLmlmVHJ1ZSB7CgkJCQkJCWFuc3dlci5yZXR1cm4KCQkJCQl9CgkJCQl9OwoJCQkJKHAuc3F1YXJlID4gaykuaWZUcnVlIHsKCQkJCQlhbnN3ZXIuYWRkIShrKTsKCQkJCQlhbnN3ZXIucmV0dXJuCgkJCQl9OwoJCQkJaW5kZXggOj0gaW5kZXggKyAxCgkJCX0ucmVwZWF0Rm9yZXZlcjsKCQkJYW5zd2VyCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      ); /* Statements */
      let _index = 1n;
      let _k = _Integer_1(_self);
      let _answer = [];
      _repeatForever_1(sl.annotateFunction(function () {
        /* Statements */
        let _p = _prime_1(_index);
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_percentSign_2(_k, _p), 0n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(_answer, _p);
            _k = _solidusSolidus_2(_k, _p);
            return _ifTrue_2(
              _isOne_1(_k),
              sl.annotateFunction(function () {
                /* Statements */
                return _return_1(_answer);
              }, []),
            );
          }, []),
        );
        _ifTrue_2(
          _greaterThanSign_2(_square_1(_p), _k),
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(_answer, _k);
            return _return_1(_answer);
          }, []),
        );
        return _index = _plusSign_2(_index, 1n);
      }, []));
      return _answer;
    }, ["return/1"]));
  }, ["self"]),
], [
  ["wheelSieve"],
  ["limit"],
  "eyA6bGltaXQgfAoJCWxldCBwID0gW107CgkJbGltaXQud2hlZWxTaWV2ZURvIHsgOmkgfAoJCQlwLmFkZCEoaSkKCQl9OwoJCXAKCX0=",
  sl.annotateFunction(function (_limit) {
    /* Statements */
    let _p = [];
    _wheelSieveDo_2(
      _limit,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _addInPlace_2(_p, _i);
      }, ["i"]),
    );
    return _p;
  }, ["limit"]),
], [
  ["wheelSieveDo"],
  ["limit", "aFunction/1"],
  "eyA6bGltaXQgOmFGdW5jdGlvbi8xIHwKCQkobGltaXQgPj0gMkwpLmlmVHJ1ZSB7CgkJCWxldCBjID0gTGlzdChsaW1pdCArIDFMLCBmYWxzZSk7CgkJCWxldCBrID0gOUw7CgkJCWxldCBwMSA9IDExTDsKCQkJbGV0IHAyID0gMTIxTDsKCQkJLyogRmlyc3QgZGlmZmVyZW5jZXMgb2YgMTEtcm91Z2ggbnVtYmVyczogbm90IGRpdmlzaWJsZSBieSAyLCAzLCA1IG9yIDcuIGh0dHBzOi8vb2Vpcy5vcmcvQTA0OTI5NiAqLwoJCQlsZXQgeiA9IFsyTCA0TCAyTCA0TCA2TCAyTCA2TCA0TCAyTCA0TCA2TCA2TCAyTCA2TCA0TCAyTCA2TCA0TCA2TCA4TCA0TCAyTCA0TCAyTCA0TCA4TCA2TCA0TCA2TCAyTCA0TCA2TCAyTCA2TCA2TCA0TCAyTCA0TCA2TCAyTCA2TCA0TCAyTCA0TCAyTCAxMEwgMkwgMTBMXTsKCQkJbGV0IHcgPSAwTDsKCQkJbGV0IGogPSAzTDsKCQkJY1sxXSA6PSB0cnVlOwoJCQljWzJdIDo9IHRydWU7CgkJCXsKCQkJCWsgPD0gbGltaXQKCQkJfS53aGlsZVRydWUgewoJCQkJY1trICsgMUxdIDo9IHRydWU7CgkJCQlrIDo9IGsgKyA2TAoJCQl9OwoJCQlrIDo9IDI1TDsKCQkJewoJCQkJayA8PSBsaW1pdAoJCQl9LndoaWxlVHJ1ZSB7CgkJCQljW2sgKyAxTF0gOj0gdHJ1ZTsKCQkJCWsgOj0gayArIDEwTAoJCQl9OwoJCQlrIDo9IDQ5TDsKCQkJewoJCQkJayA8PSBsaW1pdAoJCQl9LndoaWxlVHJ1ZSB7CgkJCQljW2sgKyAxTF0gOj0gdHJ1ZTsKCQkJCWsgOj0gayArIDE0TAoJCQl9OwoJCQl7CgkJCQlwMiA8PSBsaW1pdAoJCQl9LndoaWxlVHJ1ZSB7CgkJCQlsZXQgaSA9IHAyOwoJCQkJbGV0IG9rID0gdHJ1ZTsKCQkJCXsKCQkJCQlpIDw9IGxpbWl0CgkJCQl9LndoaWxlVHJ1ZSB7CgkJCQkJY1tpICsgMUxdIDo9IHRydWU7CgkJCQkJaSA6PSBpICsgKDJMICogcDEpCgkJCQl9OwoJCQkJewoJCQkJCW9rCgkJCQl9LndoaWxlVHJ1ZSB7CgkJCQkJcDEgOj0gcDEgKyB6W3cgKyAxTF07CgkJCQkJdyA6PSAodyArIDFMKSAlIDQ4TDsKCQkJCQlvayA6PSBjW3AxICsgMUxdCgkJCQl9OwoJCQkJcDIgOj0gcDEgKiBwMQoJCQl9OwoJCQlhRnVuY3Rpb24oMkwpOwoJCQl7CgkJCQlqIDw9IGxpbWl0CgkJCX0ud2hpbGVUcnVlIHsKCQkJCWNbaiArIDFMXS5pZkZhbHNlIHsKCQkJCQlhRnVuY3Rpb24oaikKCQkJCX07CgkJCQlqIDo9IGogKyAyTAoJCQl9OwoJCQluaWwKCQl9Cgl9",
  sl.annotateFunction(function (_limit, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _limit, _aFunction_1",
    ); /* Statements */
    return _ifTrue_2(
      _greaterThanSignEqualsSign_2(_limit, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        let _c = _List_2(_plusSign_2(_limit, 1n), false);
        let _k = 9n;
        let _p1 = 11n;
        let _p2 = 121n;
        let _z = [
          2n,
          4n,
          2n,
          4n,
          6n,
          2n,
          6n,
          4n,
          2n,
          4n,
          6n,
          6n,
          2n,
          6n,
          4n,
          2n,
          6n,
          4n,
          6n,
          8n,
          4n,
          2n,
          4n,
          2n,
          4n,
          8n,
          6n,
          4n,
          6n,
          2n,
          4n,
          6n,
          2n,
          6n,
          6n,
          4n,
          2n,
          4n,
          6n,
          2n,
          6n,
          4n,
          2n,
          4n,
          2n,
          10n,
          2n,
          10n,
        ];
        let _w = 0n;
        let _j = 3n;
        _putInPlace_3(_c, 1n, true);
        _putInPlace_3(_c, 2n, true);
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_k, _limit);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(_c, _plusSign_2(_k, 1n), true);
            return _k = _plusSign_2(_k, 6n);
          }, []),
        );
        _k = 25n;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_k, _limit);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(_c, _plusSign_2(_k, 1n), true);
            return _k = _plusSign_2(_k, 10n);
          }, []),
        );
        _k = 49n;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_k, _limit);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(_c, _plusSign_2(_k, 1n), true);
            return _k = _plusSign_2(_k, 14n);
          }, []),
        );
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_p2, _limit);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _i = _p2;
            let _ok = true;
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _lessThanSignEqualsSign_2(_i, _limit);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _putInPlace_3(_c, _plusSign_2(_i, 1n), true);
                return _i = _plusSign_2(_i, _asterisk_2(2n, _p1));
              }, []),
            );
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _ok;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _p1 = _plusSign_2(_p1, _at_2(_z, _plusSign_2(_w, 1n)));
                _w = _percentSign_2(_plusSign_2(_w, 1n), 48n);
                return _ok = _at_2(_c, _plusSign_2(_p1, 1n));
              }, []),
            );
            return _p2 = _asterisk_2(_p1, _p1);
          }, []),
        );
        _aFunction_1(2n);
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_j, _limit);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _ifFalse_2(
              _at_2(_c, _plusSign_2(_j, 1n)),
              sl.annotateFunction(function () {
                /* Statements */
                return _aFunction_1(_j);
              }, []),
            );
            return _j = _plusSign_2(_j, 2n);
          }, []),
        );
        return null;
      }, []),
    );
  }, ["limit", "aFunction/1"]),
]]);
_declareMethodList_3(["@Number"], "Primes", [[
  ["isPrimePower"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHByaW1lRmFjdG9ycyA9IHNlbGYuZmFjdG9ySW50ZWdlcjsKCQlwcmltZUZhY3RvcnMuc2l6ZSA9IDEgJiB7CgkJCXByaW1lRmFjdG9yc1sxXVsxXS5pc1ByaW1lCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _primeFactors = _factorInteger_1(_self);
    return _ampersand_2(
      _equalsSign_2(_size_1(_primeFactors), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _isPrime_1(_at_2(_at_2(_primeFactors, 1n), 1n));
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["Float", "Fraction", "Integer"], "Primes", [[
  ["primeExponents"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHAgPSBzZWxmLmZhY3RvckludGVnZXI7CgkJbGV0IFtxLCBfXSA9IHAubGFzdDsKCQlsZXQgbSA9IHAubWF0cml4VG9NYXA7CgkJcS5wcmltZXNVcFRvLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCW0uYXRJZkFic2VudChlYWNoKSB7CgkJCQkwTAoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _p = _factorInteger_1(_self);
    let __SplVar2 = _assertIsOfSize_2(_last_1(_p), 2n);
    let _q = _at_2(__SplVar2, 1n);
    let __SplUnused7 = _at_2(__SplVar2, 2n);
    let _m = _matrixToMap_1(_p);
    return _collect_2(
      _primesUpTo_1(_q),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _atIfAbsent_3(
          _m,
          _each,
          sl.annotateFunction(function () {
            /* Statements */
            return 0n;
          }, []),
        );
      }, ["each"]),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["Fraction"], "Primes", [[
  ["factorInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLm51bWVyYXRvcjsKCQlsZXQgZCA9IHNlbGYuZGVub21pbmF0b3I7CgkJbGV0IGEgPSBuLmZhY3RvckludGVnZXI7CgkJKGQgPSAxTCkuaWYgewoJCQlhCgkJfSB7CgkJCWxldCBiID0gZC5mYWN0b3JJbnRlZ2VyOwoJCQliLmRvIHsgOmVhY2ggfAoJCQkJZWFjaFsyXSA6PSBlYWNoWzJdLm5lZ2F0ZQoJCQl9OwoJCQkobiA9IDFMKS5pZiB7CgkJCQliCgkJCX0gewoJCQkJKGEgKysgYikuc29ydEJ5IShwcmVjZWRlcy8yKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _numerator_1(_self);
    let _d = _denominator_1(_self);
    let _a = _factorInteger_1(_n);
    return _if_3(
      _equalsSign_2(_d, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _a;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _b = _factorInteger_1(_d);
        _do_2(
          _b,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _putInPlace_3(_each, 2n, _negate_1(_at_2(_each, 2n)));
          }, ["each"]),
        );
        return _if_3(
          _equalsSign_2(_n, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _b;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _sortByInPlace_2(_plusSignPlusSign_2(_a, _b), _precedes_2);
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["primeFactors"],
  ["self", "convention"],
  "eyA6c2VsZiA6Y29udmVudGlvbiB8CgkJbGV0IGEgPSBzZWxmLm51bWVyYXRvci5wcmltZUZhY3RvcnMoY29udmVudGlvbik7CgkJbGV0IGIgPSBzZWxmLmRlbm9taW5hdG9yLnByaW1lRmFjdG9ycyhjb252ZW50aW9uKS5jb2xsZWN0IHsgOmVhY2ggfAoJCQl1bmNoZWNrZWRGcmFjdGlvbigxTCwgZWFjaCkKCQl9OwoJCWEgKysgYgoJfQ==",
  sl.annotateFunction(function (_self, _convention) {
    /* Statements */
    let _a = _primeFactors_2(_numerator_1(_self), _convention);
    let _b = _collect_2(
      _primeFactors_2(_denominator_1(_self), _convention),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _uncheckedFraction_2(1n, _each);
      }, ["each"]),
    );
    return _plusSignPlusSign_2(_a, _b);
  }, ["self", "convention"]),
], [
  ["primeFactors"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcmltZUZhY3RvcnMoJ1N0YW5kYXJkJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _primeFactors_2(_self, "Standard");
  }, ["self"]),
], [
  ["primeLimit"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5udW1lcmF0b3IucHJpbWVMaW1pdC5tYXgoc2VsZi5kZW5vbWluYXRvci5wcmltZUxpbWl0KQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _max_2(
      _primeLimit_1(_numerator_1(_self)),
      _primeLimit_1(_denominator_1(_self)),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["@ImplicitInteger"], "Primes", [[
  ["primePi"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mbG9vci5wcmltZVBpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _primePi_1(_floor_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["Complex"], "Primes", [[
  ["gaussianPrimeSpiral"],
  ["c", "k", "d"],
  "eyA6YyA6ayA6ZCB8CgkJbGV0IHQgPSBEaWN0aW9uYXJ5WwoJCQkxSjAgLT4gMEoxLAoJCQkwSjEgLT4gLTFKMCwKCQkJLTFKMCAtPiAwSi0xLAoJCQkwSi0xIC0+IDFKMAoJCV07CgkJbGV0IHogPSBjICsgZDsKCQlsZXQgcCA9IFtjLCB6XTsKCQlsZXQgaSA9IDE7CgkJewoJCQlpIDo9IGkgKyAxOwoJCQl6LmlzR2F1c3NpYW5QcmltZS5pZlRydWUgewoJCQkJcC5hZGQhKHopOwoJCQkJZCA6PSB0LmF0KGQpCgkJCX07CgkJCXogOj0geiArIGQKCQl9LmRvV2hpbGVUcnVlIHsKCQkJaSA8IGsgJiB7CgkJCQl6ICE9IGMKCQkJfQoJCX07CgkJW3AsIGldCgl9",
  sl.annotateFunction(function (_c, _k, _d) {
    /* Statements */
    let _t = _Dictionary_1([
      _hyphenMinusGreaterThanSign_2(_Complex_2(1.0, 0.0), _Complex_2(0.0, 1.0)),
      _hyphenMinusGreaterThanSign_2(
        _Complex_2(0.0, 1.0),
        _Complex_2(-1.0, 0.0),
      ),
      _hyphenMinusGreaterThanSign_2(
        _Complex_2(-1.0, 0.0),
        _Complex_2(0.0, -1.0),
      ),
      _hyphenMinusGreaterThanSign_2(
        _Complex_2(0.0, -1.0),
        _Complex_2(1.0, 0.0),
      ),
    ]);
    let _z = _plusSign_2(_c, _d);
    let _p = [_c, _z];
    let _i = 1n;
    _doWhileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        _i = _plusSign_2(_i, 1n);
        _ifTrue_2(
          _isGaussianPrime_1(_z),
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(_p, _z);
            return _d = _at_2(_t, _d);
          }, []),
        );
        return _z = _plusSign_2(_z, _d);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _lessThanSign_2(_i, _k),
          sl.annotateFunction(function () {
            /* Statements */
            return _exclamationMarkEqualsSign_2(_z, _c);
          }, []),
        );
      }, []),
    );
    return [_p, _i];
  }, ["c", "k", "d"]),
], [
  ["gaussianPrimeSpiral"],
  ["c"],
  "eyA6YyB8CgkJYy5nYXVzc2lhblByaW1lU3BpcmFsKDFfMDAwXzAwMCwgMUowKQoJfQ==",
  sl.annotateFunction(function (_c) {
    /* Statements */
    return _gaussianPrimeSpiral_3(_c, 1000000n, _Complex_2(1.0, 0.0));
  }, ["c"]),
], [
  ["isComposite"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0dhdXNzaWFuUHJpbWUubm90Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _not_1(_isGaussianPrime_1(_self));
  }, ["self"]),
], [
  ["isGaussianPrime"],
  ["self"],
  "eyA6c2VsZiB8CgkJaXNHYXVzc2lhblByaW1lUGFpcigKCQkJc2VsZi5yZWFsLkwsCgkJCXNlbGYuaW1hZ2luYXJ5LkwKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isGaussianPrimePair_2(
      _L_1(_real_1(_self)),
      _L_1(_imaginary_1(_self)),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["@Collection"], "Primes", [[
  ["isCoprime"],
  ["self"],
  "eyA6c2VsZiB8CgkJd2l0aFJldHVybiB7IDpyZXR1cm4vMSB8CgkJCTEudG9EbyhzZWxmLnNpemUgLSAxKSB7IDppIHwKCQkJCShpICsgMSkudG9EbyhzZWxmLnNpemUpIHsgOmogfAoJCQkJCXNlbGZbaV0uaXNDb3ByaW1lKHNlbGZbal0pLmlmRmFsc2UgewoJCQkJCQlmYWxzZS5yZXR1cm4KCQkJCQl9CgkJCQl9CgkJCX07CgkJCXRydWUKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      ); /* Statements */
      _toDo_3(
        1n,
        _hyphenMinus_2(_size_1(_self), 1n),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _toDo_3(
            _plusSign_2(_i, 1n),
            _size_1(_self),
            sl.annotateFunction(function (_j) {
              /* Statements */
              return _ifFalse_2(
                _isCoprime_2(_at_2(_self, _i), _at_2(_self, _j)),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _return_1(false);
                }, []),
              );
            }, ["j"]),
          );
        }, ["i"]),
      );
      return true;
    }, ["return/1"]));
  }, ["self"]),
]]);
_declareMethodList_3(["@Collection"], "Primes", [[
  ["nonPrime"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KG5vblByaW1lLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _nonPrime_1);
  }, ["self"]),
], [
  ["prime"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHByaW1lLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _prime_1);
  }, ["self"]),
], [
  ["primeNu"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHByaW1lTnUvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _primeNu_1);
  }, ["self"]),
], [
  ["primeOmega"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHByaW1lT21lZ2EvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _primeOmega_1);
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Primes", [[
  ["ludicArray"],
  ["shape"],
  "eyA6c2hhcGUgfAoJCWxldCBbbSwgbl0gPSBzaGFwZTsKCQlsZXQgbCA9IChtICogbikuc3F1YXJlIC8gMjsKCQlsZXQgdCA9IFsyIC4uIGxdOwoJCWxldCBhID0gW107CgkJewoJCQlhLnNpemUgPD0gbQoJCX0ud2hpbGVUcnVlIHsKCQkJbGV0IGsgPSB0WzFdOwoJCQlsZXQgciA9IFJhbmdlKDEsIHQuc2l6ZSwgayk7CgkJCWxldCB1ID0gdC5yZWplY3RJbmRpY2VzKHIpOwoJCQlsZXQgdiA9IHQuY29tcGxlbWVudCh1KTsKCQkJYS5hZGQhKHYuZmlyc3QobikpOwoJCQl0IDo9IHUKCQl9OwoJCWEKCX0=",
  sl.annotateFunction(function (_shape) {
    /* Statements */
    let __SplVar3 = _assertIsOfSize_2(_shape, 2n);
    let _m = _at_2(__SplVar3, 1n);
    let _n = _at_2(__SplVar3, 2n);
    let _l = _solidus_2(_square_1(_asterisk_2(_m, _n)), 2n);
    let _t = _listRange_2(2n, _l);
    let _a = [];
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSignEqualsSign_2(_size_1(_a), _m);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _k = _at_2(_t, 1n);
        let _r = _Range_3(1n, _size_1(_t), _k);
        let _u = _rejectIndices_2(_t, _r);
        let _v = _complement_2(_t, _u);
        _addInPlace_2(_a, _first_2(_v, _n));
        return _t = _u;
      }, []),
    );
    return _a;
  }, ["shape"]),
], [
  ["primesListExtendedToIndex"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlsZXQgcCA9IHNlbGYubGFzdDsKCQkoYW5JbnRlZ2VyIC0gc2VsZi5zaXplKS50aW1lc1JlcGVhdCB7CgkJCXAgOj0gcC5uZXh0UHJpbWU7CgkJCXNlbGYuYWRkIShwKQoJCX07CgkJcAoJfQ==",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    let _p = _last_1(_self);
    _timesRepeat_2(
      _hyphenMinus_2(_anInteger, _size_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        _p = _nextPrime_1(_p);
        return _addInPlace_2(_self, _p);
      }, []),
    );
    return _p;
  }, ["self", "anInteger"]),
]]);
_declareMethodList_3(["@Cache"], "Primes", [[
  ["cachedPrimesList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ3ByaW1lc0xpc3QnKSB7CgkJCTIwMEwud2hlZWxTaWV2ZQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "primesList",
      sl.annotateFunction(function () {
        /* Statements */
        return _wheelSieve_1(200n);
      }, []),
    );
  }, ["self"]),
], [
  ["cachedPrimesListExtendedToIndex"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlsZXQgcHJpbWVzTGlzdCA9IHNlbGYuY2FjaGVkUHJpbWVzTGlzdDsKCQkoYW5JbnRlZ2VyID4gcHJpbWVzTGlzdC5zaXplKS5pZlRydWUgewoJCQlsZXQgbGltaXQgPSBhbkludGVnZXIucHJpbWVCb3VuZHMubWF4LmNlaWxpbmc7CgkJCXByaW1lc0xpc3QgOj0gbGltaXQud2hlZWxTaWV2ZTsKCQkJc2VsZi5jYWNoZS5wdXQhKCdwcmltZXNMaXN0JywgcHJpbWVzTGlzdCkKCQl9OwoJCXByaW1lc0xpc3QKCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    let _primesList = _cachedPrimesList_1(_self);
    _ifTrue_2(
      _greaterThanSign_2(_anInteger, _size_1(_primesList)),
      sl.annotateFunction(function () {
        /* Statements */
        let _limit = _ceiling_1(_max_1(_primeBounds_1(_anInteger)));
        _primesList = _wheelSieve_1(_limit);
        return _putInPlace_3(_cache_1(_self), "primesList", _primesList);
      }, []),
    );
    return _primesList;
  }, ["self", "anInteger"]),
], [
  ["cachedPrimesListExtendedToPrime"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlsZXQgcHJpbWVzTGlzdCA9IHNlbGYuY2FjaGVkUHJpbWVzTGlzdDsKCQkocHJpbWVzTGlzdC5sYXN0IDwgYW5JbnRlZ2VyKS5pZlRydWUgewoJCQlwcmltZXNMaXN0IDo9IGFuSW50ZWdlci53aGVlbFNpZXZlOwoJCQlzZWxmLmNhY2hlLnB1dCEoJ3ByaW1lc0xpc3QnLCBwcmltZXNMaXN0KQoJCX07CgkJcHJpbWVzTGlzdAoJfQ==",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    let _primesList = _cachedPrimesList_1(_self);
    _ifTrue_2(
      _lessThanSign_2(_last_1(_primesList), _anInteger),
      sl.annotateFunction(function () {
        /* Statements */
        _primesList = _wheelSieve_1(_anInteger);
        return _putInPlace_3(_cache_1(_self), "primesList", _primesList);
      }, []),
    );
    return _primesList;
  }, ["self", "anInteger"]),
], [
  ["isCachedPrime"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlsZXQgcCA9IHNlbGYuY2FjaGVkUHJpbWVzTGlzdDsKCQkocC5sYXN0ID49IGFuSW50ZWdlcikgJiB7CgkJCXAuYmluYXJ5U2VhcmNoKGFuSW50ZWdlcikgIT0gMEwKCQl9Cgl9",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    let _p = _cachedPrimesList_1(_self);
    return _ampersand_2(
      _greaterThanSignEqualsSign_2(_last_1(_p), _anInteger),
      sl.annotateFunction(function () {
        /* Statements */
        return _exclamationMarkEqualsSign_2(
          _binarySearch_2(_p, _anInteger),
          0n,
        );
      }, []),
    );
  }, ["self", "anInteger"]),
], [
  ["isMultipleOfCachedPrime"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLmNhY2hlZFByaW1lc0xpc3QuYW55U2F0aXNmeSB7IDpwIHwKCQkJYW5JbnRlZ2VyLmRpdmlzaWJsZShwKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _anySatisfy_2(
      _cachedPrimesList_1(_self),
      sl.annotateFunction(function (_p) {
        /* Statements */
        return _divisible_2(_anInteger, _p);
      }, ["p"]),
    );
  }, ["self", "anInteger"]),
], [
  ["smallPrimes"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ3NtYWxsUHJpbWVzJykgewoJCQlbCgkJCQkyTCAgM0wgIDVMICA3TCAxMUwKCQkJCTEzTCAxN0wgMTlMIDIzTCAyOUwKCQkJCTMxTCAzN0wgNDFMIDQzTCA0N0wKCQkJCTUzTCA1OUwgNjFMIDY3TCA3MUwKCQkJCTczTCA3OUwgODNMIDg5TCA5N0wKCQkJCTEwMUwgMTAzTCAxMDdMIDEwOUwgMTEzTAoJCQkJMTI3TCAxMzFMIDEzN0wgMTM5TCAxNDlMCgkJCQkxNTFMIDE1N0wgMTYzTCAxNjdMIDE3M0wKCQkJCTE3OUwgMTgxTCAxOTFMIDE5M0wgMTk3TAoJCQkJMTk5TCAyMTFMCgkJCV0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "smallPrimes",
      sl.annotateFunction(function () {
        /* Statements */
        return [
          2n,
          3n,
          5n,
          7n,
          11n,
          13n,
          17n,
          19n,
          23n,
          29n,
          31n,
          37n,
          41n,
          43n,
          47n,
          53n,
          59n,
          61n,
          67n,
          71n,
          73n,
          79n,
          83n,
          89n,
          97n,
          101n,
          103n,
          107n,
          109n,
          113n,
          127n,
          131n,
          137n,
          139n,
          149n,
          151n,
          157n,
          163n,
          167n,
          173n,
          179n,
          181n,
          191n,
          193n,
          197n,
          199n,
          211n,
        ];
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["@RandomNumberGenerator"], "Primes", [[
  ["randomPrime"],
  ["self", "iMin", "iMax", "shape"],
  "eyA6c2VsZiA6aU1pbiA6aU1heCA6c2hhcGUgfAoJCWxldCBsaXN0ID0gaU1pbi5wcmltZXNCZXR3ZWVuKGlNYXgpOwoJCXsKCQkJbGV0IGluZGV4ID0gc2VsZi5yYW5kb21TbWFsbEludGVnZXIoWzEsIGxpc3Quc2l6ZV0sIFtdKTsKCQkJbGlzdFtpbmRleF0KCQl9ICEgc2hhcGUKCX0=",
  sl.annotateFunction(function (_self, _iMin, _iMax, _shape) {
    /* Statements */
    let _list = _primesBetween_2(_iMin, _iMax);
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _index = _randomSmallInteger_3(_self, [1n, _size_1(_list)], []);
        return _at_2(_list, _index);
      }, []),
      _shape,
    );
  }, ["self", "iMin", "iMax", "shape"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "Primes", [[
  ["erdosTuranConstruction"],
  ["n"],
  "eyA6biB8CgkJKAoJCQluLmlzT2RkICYgewoJCQkJbi5pc1ByaW1lCgkJCX0KCQkpLmlmIHsKCQkJMEwudG9Db2xsZWN0KG4gLSAxTCkgeyA6ayB8CgkJCQkoMkwgKiBuICogaykgKyBrLnBvd2VyTW9kKDJMLCBuKQoJCQl9CgkJfSB7CgkJCW4uZXJyb3IoJ2VyZG9zVHVyYW5Db25zdHJ1Y3Rpb246IG5vdCBvZGQgcHJpbWUnKQoJCX0KCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _ampersand_2(
        _isOdd_1(_n),
        sl.annotateFunction(function () {
          /* Statements */
          return _isPrime_1(_n);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _toCollect_3(
          0n,
          _hyphenMinus_2(_n, 1n),
          sl.annotateFunction(function (_k) {
            /* Statements */
            return _plusSign_2(
              _asterisk_2(_asterisk_2(2n, _n), _k),
              _powerMod_3(_k, 2n, _n),
            );
          }, ["k"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_n, "erdosTuranConstruction: not odd prime");
      }, []),
    );
  }, ["n"]),
], [
  ["optimalGolombRulers"],
  ["m"],
  "eyA6bSB8CgkJbGV0IHRhYmxlID0gWwoJCQlbMSAwXSAtPiBbMF0sCgkJCVsyIDFdIC0+IFswIDFdLAoJCQlbMyAzXSAtPiBbMCAxIDNdLAoJCQlbNCA2XSAtPiBbMCAxIDQgNl0sCgkJCVs1IDExXSAtPiBbMCAxIDQgOSAxMTsgMCAyIDcgOCAxMV0sCgkJCVs2IDE3XSAtPiBbMCAxIDQgMTAgMTIgMTc7IDAgMSA0IDEwIDE1IDE3OyAwIDEgOCAxMSAxMyAxNzsgMCAxIDggMTIgMTQgMTddLAoJCQlbNyAyNV0gLT4gWzAgMSA0IDEwIDE4IDIzIDI1OyAwIDEgNyAxMSAyMCAyMyAyNTsgMCAxIDExIDE2IDE5IDIzIDI1OyAwIDIgMyAxMCAxNiAyMSAyNTsgMCAyIDcgMTMgMjEgMjIgMjVdLAoJCQlbOCAzNF0gLT4gWzAgMSA0IDkgMTUgMjIgMzIgMzRdLAoJCQlbOSA0NF0gLT4gWzAgMSA1IDEyIDI1IDI3IDM1IDQxIDQ0XSwKCQkJWzEwIDU1XSAtPiBbMCAxIDYgMTAgMjMgMjYgMzQgNDEgNTMgNTVdLAoJCQlbMTEgNzJdIC0+IFswIDEgNCAxMyAyOCAzMyA0NyA1NCA2NCA3MCA3MjsgMCAxIDkgMTkgMjQgMzEgNTIgNTYgNTggNjkgNzJdLAoJCQlbMTIgODVdIC0+IFswIDIgNiAyNCAyOSA0MCA0MyA1NSA2OCA3NSA3NiA4NV0sCgkJCVsxMyAxMDZdIC0+IFswIDIgNSAyNSAzNyA0MyA1OSA3MCA4NSA4OSA5OCA5OSAxMDZdLAoJCQlbMTQgMTI3XSAtPiBbMCA0IDYgMjAgMzUgNTIgNTkgNzcgNzggODYgODkgOTkgMTIyIDEyN10sCgkJCVsxNSAxNTFdIC0+IFswIDQgMjAgMzAgNTcgNTkgNjIgNzYgMTAwIDExMSAxMjMgMTM2IDE0NCAxNDUgMTUxXSwKCQkJWzE2IDE3N10gLT4gWzAgMSA0IDExIDI2IDMyIDU2IDY4IDc2IDExNSAxMTcgMTM0IDE1MCAxNjMgMTY4IDE3N10sCgkJCVsxNyAxOTldIC0+IFswIDUgNyAxNyA1MiA1NiA2NyA4MCA4MSAxMDAgMTIyIDEzOCAxNTkgMTY1IDE2OCAxOTEgMTk5XSwKCQkJWzE4IDIxNl0gLT4gWzAgMiAxMCAyMiA1MyA1NiA4MiA4MyA4OSA5OCAxMzAgMTQ4IDE1MyAxNjcgMTg4IDE5MiAyMDUgMjE2XSwKCQkJWzE5IDI0Nl0gLT4gWzAgMSA2IDI1IDMyIDcyIDEwMCAxMDggMTIwIDEzMCAxNTMgMTY5IDE4NyAxOTAgMjA0IDIzMSAyMzMgMjQyIDI0Nl0sCgkJCVsyMCAyODNdIC0+IFswIDEgOCAxMSA2OCA3NyA5NCAxMTYgMTIxIDE1NiAxNTggMTc5IDE5NCAyMDggMjEyIDIyOCAyNDAgMjUzIDI1OSAyODNdLAoJCQlbMjEgMzMzXSAtPiBbMCAyIDI0IDU2IDc3IDgyIDgzIDk1IDEyOSAxNDQgMTc5IDE4NiAxOTUgMjU1IDI2NSAyODUgMjkzIDI5NiAzMTAgMzI5IDMzM10sCgkJCVsyMiAzNTZdIC0+IFswIDEgOSAxNCA0MyA3MCAxMDYgMTIyIDEyNCAxMjggMTU5IDE3OSAyMDQgMjIzIDI1MyAyNjMgMjcwIDI5MSAzMzAgMzQxIDM1MyAzNTZdLAoJCQlbMjMgMzcyXSAtPiBbMCAzIDcgMTcgNjEgNjYgOTEgOTkgMTE0IDE1OSAxNzEgMTk5IDIwMCAyMjYgMjM1IDI0NiAyNzcgMzE2IDMyOSAzNDggMzUwIDM2NiAzNzJdLAoJCQlbMjQgNDI1XSAtPiBbMCA5IDMzIDM3IDM4IDk3IDEyMiAxMjkgMTQwIDE0MiAxNTIgMTkxIDIwNSAyMDggMjUyIDI3OCAyODYgMzI2IDMzMiAzNTMgMzY4IDM4NCA0MDMgNDI1XSwKCQkJWzI1IDQ4MF0gLT4gWzAgMTIgMjkgMzkgNzIgOTEgMTQ2IDE1NyAxNjAgMTYxIDE2NiAxOTEgMjA3IDIxNCAyNTggMjkwIDMxNiAzNTQgMzcyIDM5NCAzOTYgNDMxIDQ1OSA0NjcgNDgwXSwKCQkJWzI2IDQ5Ml0gLT4gWzAgMSAzMyA4MyAxMDQgMTEwIDEyNCAxNjMgMTg1IDIwMCAyMDMgMjQ5IDI1MSAyNTggMzE0IDMxOCAzNDMgMzU2IDM4NiA0MzAgNDQwIDQ1NiA0NjQgNDc1IDQ4NyA0OTJdLAoJCQlbMjcgNTUzXSAtPiBbMCAzIDE1IDQxIDY2IDk1IDk3IDEwNiAxNDIgMTUyIDIyMCAyMjEgMjI1IDI0MiAyOTUgMzMwIDMzOCAzNTQgMzgyIDM4OCA0MDIgNDE1IDQ4NiA1MDQgNTIzIDU0NiA1NTNdLAoJCQlbMjggNTg1XSAtPiBbMCAzIDE1IDQxIDY2IDk1IDk3IDEwNiAxNDIgMTUyIDIyMCAyMjEgMjI1IDI0MiAyOTUgMzMwIDMzOCAzNTQgMzgyIDM4OCA0MDIgNDE1IDQ4NiA1MDQgNTIzIDU0NiA1NTMgNTg1XQoJCV07CgkJdGFibGUuZGV0ZWN0SWZGb3VuZElmTm9uZSB7IDplYWNoIHwKCQkJZWFjaC5rZXkuYXQoMSkgPSBtCgkJfSB7IDplYWNoIHwKCQkJbGV0IHIgPSBlYWNoLnZhbHVlOwoJCQlyLmlzVmVjdG9yLmlmIHsKCQkJCVtyXQoJCQl9IHsKCQkJCXIKCQkJfQoJCX0gewoJCQlbbSBuXS5lcnJvcignb3B0aW1hbEdvbG9tYlJ1bGVyczogbm8gc3VjaCBydWxlcicpCgkJfQoJfQ==",
  sl.annotateFunction(function (_m) {
    /* Statements */
    let _table = [
      _hyphenMinusGreaterThanSign_2([1n, 0n], [0n]),
      _hyphenMinusGreaterThanSign_2([2n, 1n], [0n, 1n]),
      _hyphenMinusGreaterThanSign_2([3n, 3n], [0n, 1n, 3n]),
      _hyphenMinusGreaterThanSign_2([4n, 6n], [0n, 1n, 4n, 6n]),
      _hyphenMinusGreaterThanSign_2([5n, 11n], [[0n, 1n, 4n, 9n, 11n], [
        0n,
        2n,
        7n,
        8n,
        11n,
      ]]),
      _hyphenMinusGreaterThanSign_2([6n, 17n], [
        [0n, 1n, 4n, 10n, 12n, 17n],
        [0n, 1n, 4n, 10n, 15n, 17n],
        [0n, 1n, 8n, 11n, 13n, 17n],
        [0n, 1n, 8n, 12n, 14n, 17n],
      ]),
      _hyphenMinusGreaterThanSign_2([7n, 25n], [
        [0n, 1n, 4n, 10n, 18n, 23n, 25n],
        [0n, 1n, 7n, 11n, 20n, 23n, 25n],
        [0n, 1n, 11n, 16n, 19n, 23n, 25n],
        [0n, 2n, 3n, 10n, 16n, 21n, 25n],
        [0n, 2n, 7n, 13n, 21n, 22n, 25n],
      ]),
      _hyphenMinusGreaterThanSign_2([8n, 34n], [
        0n,
        1n,
        4n,
        9n,
        15n,
        22n,
        32n,
        34n,
      ]),
      _hyphenMinusGreaterThanSign_2([9n, 44n], [
        0n,
        1n,
        5n,
        12n,
        25n,
        27n,
        35n,
        41n,
        44n,
      ]),
      _hyphenMinusGreaterThanSign_2([10n, 55n], [
        0n,
        1n,
        6n,
        10n,
        23n,
        26n,
        34n,
        41n,
        53n,
        55n,
      ]),
      _hyphenMinusGreaterThanSign_2([11n, 72n], [[
        0n,
        1n,
        4n,
        13n,
        28n,
        33n,
        47n,
        54n,
        64n,
        70n,
        72n,
      ], [0n, 1n, 9n, 19n, 24n, 31n, 52n, 56n, 58n, 69n, 72n]]),
      _hyphenMinusGreaterThanSign_2([12n, 85n], [
        0n,
        2n,
        6n,
        24n,
        29n,
        40n,
        43n,
        55n,
        68n,
        75n,
        76n,
        85n,
      ]),
      _hyphenMinusGreaterThanSign_2([13n, 106n], [
        0n,
        2n,
        5n,
        25n,
        37n,
        43n,
        59n,
        70n,
        85n,
        89n,
        98n,
        99n,
        106n,
      ]),
      _hyphenMinusGreaterThanSign_2([14n, 127n], [
        0n,
        4n,
        6n,
        20n,
        35n,
        52n,
        59n,
        77n,
        78n,
        86n,
        89n,
        99n,
        122n,
        127n,
      ]),
      _hyphenMinusGreaterThanSign_2([15n, 151n], [
        0n,
        4n,
        20n,
        30n,
        57n,
        59n,
        62n,
        76n,
        100n,
        111n,
        123n,
        136n,
        144n,
        145n,
        151n,
      ]),
      _hyphenMinusGreaterThanSign_2([16n, 177n], [
        0n,
        1n,
        4n,
        11n,
        26n,
        32n,
        56n,
        68n,
        76n,
        115n,
        117n,
        134n,
        150n,
        163n,
        168n,
        177n,
      ]),
      _hyphenMinusGreaterThanSign_2([17n, 199n], [
        0n,
        5n,
        7n,
        17n,
        52n,
        56n,
        67n,
        80n,
        81n,
        100n,
        122n,
        138n,
        159n,
        165n,
        168n,
        191n,
        199n,
      ]),
      _hyphenMinusGreaterThanSign_2([18n, 216n], [
        0n,
        2n,
        10n,
        22n,
        53n,
        56n,
        82n,
        83n,
        89n,
        98n,
        130n,
        148n,
        153n,
        167n,
        188n,
        192n,
        205n,
        216n,
      ]),
      _hyphenMinusGreaterThanSign_2([19n, 246n], [
        0n,
        1n,
        6n,
        25n,
        32n,
        72n,
        100n,
        108n,
        120n,
        130n,
        153n,
        169n,
        187n,
        190n,
        204n,
        231n,
        233n,
        242n,
        246n,
      ]),
      _hyphenMinusGreaterThanSign_2([20n, 283n], [
        0n,
        1n,
        8n,
        11n,
        68n,
        77n,
        94n,
        116n,
        121n,
        156n,
        158n,
        179n,
        194n,
        208n,
        212n,
        228n,
        240n,
        253n,
        259n,
        283n,
      ]),
      _hyphenMinusGreaterThanSign_2([21n, 333n], [
        0n,
        2n,
        24n,
        56n,
        77n,
        82n,
        83n,
        95n,
        129n,
        144n,
        179n,
        186n,
        195n,
        255n,
        265n,
        285n,
        293n,
        296n,
        310n,
        329n,
        333n,
      ]),
      _hyphenMinusGreaterThanSign_2([22n, 356n], [
        0n,
        1n,
        9n,
        14n,
        43n,
        70n,
        106n,
        122n,
        124n,
        128n,
        159n,
        179n,
        204n,
        223n,
        253n,
        263n,
        270n,
        291n,
        330n,
        341n,
        353n,
        356n,
      ]),
      _hyphenMinusGreaterThanSign_2([23n, 372n], [
        0n,
        3n,
        7n,
        17n,
        61n,
        66n,
        91n,
        99n,
        114n,
        159n,
        171n,
        199n,
        200n,
        226n,
        235n,
        246n,
        277n,
        316n,
        329n,
        348n,
        350n,
        366n,
        372n,
      ]),
      _hyphenMinusGreaterThanSign_2([24n, 425n], [
        0n,
        9n,
        33n,
        37n,
        38n,
        97n,
        122n,
        129n,
        140n,
        142n,
        152n,
        191n,
        205n,
        208n,
        252n,
        278n,
        286n,
        326n,
        332n,
        353n,
        368n,
        384n,
        403n,
        425n,
      ]),
      _hyphenMinusGreaterThanSign_2([25n, 480n], [
        0n,
        12n,
        29n,
        39n,
        72n,
        91n,
        146n,
        157n,
        160n,
        161n,
        166n,
        191n,
        207n,
        214n,
        258n,
        290n,
        316n,
        354n,
        372n,
        394n,
        396n,
        431n,
        459n,
        467n,
        480n,
      ]),
      _hyphenMinusGreaterThanSign_2([26n, 492n], [
        0n,
        1n,
        33n,
        83n,
        104n,
        110n,
        124n,
        163n,
        185n,
        200n,
        203n,
        249n,
        251n,
        258n,
        314n,
        318n,
        343n,
        356n,
        386n,
        430n,
        440n,
        456n,
        464n,
        475n,
        487n,
        492n,
      ]),
      _hyphenMinusGreaterThanSign_2([27n, 553n], [
        0n,
        3n,
        15n,
        41n,
        66n,
        95n,
        97n,
        106n,
        142n,
        152n,
        220n,
        221n,
        225n,
        242n,
        295n,
        330n,
        338n,
        354n,
        382n,
        388n,
        402n,
        415n,
        486n,
        504n,
        523n,
        546n,
        553n,
      ]),
      _hyphenMinusGreaterThanSign_2([28n, 585n], [
        0n,
        3n,
        15n,
        41n,
        66n,
        95n,
        97n,
        106n,
        142n,
        152n,
        220n,
        221n,
        225n,
        242n,
        295n,
        330n,
        338n,
        354n,
        382n,
        388n,
        402n,
        415n,
        486n,
        504n,
        523n,
        546n,
        553n,
        585n,
      ]),
    ];
    return _detectIfFoundIfNone_4(
      _table,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _equalsSign_2(_at_2(_key_1(_each), 1n), _m);
      }, ["each"]),
      sl.annotateFunction(function (_each) {
        /* Statements */
        let _r = _value_1(_each);
        return _if_3(
          _isVector_1(_r),
          sl.annotateFunction(function () {
            /* Statements */
            return [_r];
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _r;
          }, []),
        );
      }, ["each"]),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2([_m, _n], "optimalGolombRulers: no such ruler");
      }, []),
    );
  }, ["m"]),
], [
  ["welchCostasArrayList"],
  ["n"],
  "eyA6biB8CgkJbi5pc1ByaW1lLmlmIHsKCQkJbGV0IHIgPSBuLnByaW1pdGl2ZVJvb3RMaXN0OwoJCQlyLmNvbGxlY3QgeyA6ZyB8CgkJCQkxLnRvQ29sbGVjdChuIC0gMSkgeyA6aSB8CgkJCQkJZy5wb3dlck1vZChpLCBuKQoJCQkJfQoJCQl9CgkJfSB7CgkJCW4uZXJyb3IoJ3dlbGNoQ29zdGFzQXJyYXlMaXN0OiBub3QgcHJpbWUnKQoJCX0KCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _isPrime_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        let _r = _primitiveRootList_1(_n);
        return _collect_2(
          _r,
          sl.annotateFunction(function (_g) {
            /* Statements */
            return _toCollect_3(
              1n,
              _hyphenMinus_2(_n, 1n),
              sl.annotateFunction(function (_i) {
                /* Statements */
                return _powerMod_3(_g, _i, _n);
              }, ["i"]),
            );
          }, ["g"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_n, "welchCostasArrayList: not prime");
      }, []),
    );
  }, ["n"]),
], [
  ["welchCostasMatrixList"],
  ["n"],
  "eyA6biB8CgkJbi53ZWxjaENvc3Rhc0FycmF5TGlzdC5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoLmNvbHVtbkJpbmFyeU1hdHJpeC5ub3JtYWxBcnJheQoJCX0KCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _collect_2(
      _welchCostasArrayList_1(_n),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _normalArray_1(_columnBinaryMatrix_1(_each));
      }, ["each"]),
    );
  }, ["n"]),
], [
  ["welchCostasSparseArrayList"],
  ["n"],
  "eyA6biB8CgkJbi53ZWxjaENvc3Rhc0FycmF5TGlzdC5jb2xsZWN0KAoJCQljb2x1bW5CaW5hcnlNYXRyaXgvMQoJCSkKCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _collect_2(_welchCostasArrayList_1(_n), _columnBinaryMatrix_1);
  }, ["n"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "Primes", [[
  ["ellipticCurveOverFiniteField"],
  ["a", "b", "q"],
  "eyA6YSA6YiA6cSB8CgkJbGV0IHAgPSBVbml2YXJpYXRlUG9seW5vbWlhbChbYiwgYSwgMEwsIDFMXSk7CgkJbGV0IGMgPSBbXTsKCQkwTC50byhxIC0gMUwpLmNvbGxlY3QgeyA6eCB8CgkJCWxldCBhID0gcC5hdCh4KTsKCQkJbGV0IGwgPSBsZWdlbmRyZVN5bWJvbChhLCBxKTsKCQkJKGwgPSAwTCkuaWZUcnVlIHsKCQkJCWMuYWRkIShbeCwgMExdKQoJCQl9OwoJCQkobCA9IDFMKS5pZlRydWUgewoJCQkJbGV0IHIgPSB0b25lbGxpU2hhbmtzQWxnb3JpdGhtKGEsIHEpOwoJCQkJbGV0IHMgPSBxIC0gcjsKCQkJCWxldCBpID0gci5taW4ocyk7CgkJCQlsZXQgaiA9IHIubWF4KHMpOwoJCQkJYy5hZGQhKFt4LCBpXSk7CgkJCQljLmFkZCEoW3gsIGpdKQoJCQl9CgkJfTsKCQljCgl9",
  sl.annotateFunction(function (_a, _b, _q) {
    /* Statements */
    let _p = _UnivariatePolynomial_1([_b, _a, 0n, 1n]);
    let _c = [];
    _collect_2(
      _to_2(0n, _hyphenMinus_2(_q, 1n)),
      sl.annotateFunction(function (_x) {
        /* Statements */
        let _a = _at_2(_p, _x);
        let _l = _legendreSymbol_2(_a, _q);
        _ifTrue_2(
          _equalsSign_2(_l, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_c, [_x, 0n]);
          }, []),
        );
        return _ifTrue_2(
          _equalsSign_2(_l, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            let _r = _tonelliShanksAlgorithm_2(_a, _q);
            let _s = _hyphenMinus_2(_q, _r);
            let _i = _min_2(_r, _s);
            let _j = _max_2(_r, _s);
            _addInPlace_2(_c, [_x, _i]);
            return _addInPlace_2(_c, [_x, _j]);
          }, []),
        );
      }, ["x"]),
    );
    return _c;
  }, ["a", "b", "q"]),
]]);
_declareMethodList_3(["@ImplicitInteger"], "Primes", [[
  ["nextPrime"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mbG9vci5uZXh0UHJpbWUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _nextPrime_1(_floor_1(_self));
  }, ["self"]),
], [
  ["previousPrime"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jZWlsaW5nLnByZXZpb3VzUHJpbWUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _previousPrime_1(_ceiling_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "Primes", [[
  ["primeBounds"],
  ["n"],
  "eyA6biB8CgkJKG4ucHJpbWVMb3dlckJvdW5kIC0tIG4ucHJpbWVVcHBlckJvdW5kKQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return (_hyphenMinusHyphenMinus_2(
      _primeLowerBound_1(_n),
      _primeUpperBound_1(_n),
    ));
  }, ["n"]),
], [
  ["primeLowerBound"],
  ["n"],
  "eyA6biB8CgkJWwoJCQl7IG4gPiAyLjAgfSAtPiB7IG4gKiAobi5sb2cgKyBuLmxvZy5sb2cgLSAxLjUpIH0KCQldLndoaWNoCgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _which_1([
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _greaterThanSign_2(_n, 2.0);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _asterisk_2(
            _n,
            _hyphenMinus_2(_plusSign_2(_log_1(_n), _log_1(_log_1(_n))), 1.5),
          );
        }, []),
      ),
    ]);
  }, ["n"]),
], [
  ["primeUpperBound"],
  ["n"],
  "eyA6biB8CgkJWwoJCQl7IG4gPiAyMC4wIH0gLT4geyBuICogKG4ubG9nICsgbi5sb2cubG9nIC0gMC41KSB9LAoJCQl7IG4gPiA2LjAgfSAtPiB7IG4gKiAobi5sb2cgKyBuLmxvZy5sb2cpIH0sCgkJCXsgbiA+IDQuMCB9IC0+IHsgbiAqIChuLmxvZyArICgyLjAgKiBuLmxvZy5sb2cpKSB9CgkJXS53aGljaAoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _which_1([
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _greaterThanSign_2(_n, 20.0);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _asterisk_2(
            _n,
            _hyphenMinus_2(_plusSign_2(_log_1(_n), _log_1(_log_1(_n))), 0.5),
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _greaterThanSign_2(_n, 6.0);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _asterisk_2(_n, _plusSign_2(_log_1(_n), _log_1(_log_1(_n))));
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _greaterThanSign_2(_n, 4.0);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _asterisk_2(
            _n,
            _plusSign_2(_log_1(_n), _asterisk_2(2.0, _log_1(_log_1(_n)))),
          );
        }, []),
      ),
    ]);
  }, ["n"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "Primes", [[
  ["primePiBounds"],
  ["x"],
  "eyA6eCB8CgkJKHgucHJpbWVQaUxvd2VyQm91bmQgLS0geC5wcmltZVBpVXBwZXJCb3VuZCkKCX0=",
  sl.annotateFunction(function (_x) {
    /* Statements */
    return (_hyphenMinusHyphenMinus_2(
      _primePiLowerBound_1(_x),
      _primePiUpperBound_1(_x),
    ));
  }, ["x"]),
], [
  ["primePiLowerBound"],
  ["x"],
  "eyA6eCB8CgkJWwoJCQl7IHggPiA1NS4wIH0gLT4geyB4IC8gKHgubG9nICsgMi4wKSB9CgkJXS53aGljaAoJfQ==",
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _which_1([
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _greaterThanSign_2(_x, 55.0);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _solidus_2(_x, _plusSign_2(_log_1(_x), 2.0));
        }, []),
      ),
    ]);
  }, ["x"]),
], [
  ["primePiUpperBound"],
  ["x"],
  "eyA6eCB8CgkJWwoJCQl7IHggPiA1NS4wIH0gLT4geyB4IC8gKHgubG9nIC0gNC4wKSB9CgkJXS53aGljaAoJfQ==",
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _which_1([
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _greaterThanSign_2(_x, 55.0);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _solidus_2(_x, _hyphenMinus_2(_log_1(_x), 4.0));
        }, []),
      ),
    ]);
  }, ["x"]),
]]);
_declareMethodList_3(["Integer"], "Primes", [[
  ["brentPollardAlgorithm"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bmNoZWNrZWRCcmVudFBvbGxhcmRBbGdvcml0aG0oMiBeIDIwKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedBrentPollardAlgorithm_2(
      _self,
      _circumflexAccent_2(2n, 20n),
    );
  }, ["self"]),
], [
  ["uncheckedBrentPollardAlgorithm"],
  ["self", "limit"],
  "eyA6c2VsZiA6bGltaXQgfAoJCTxwcmltaXRpdmU6CgkJLyogaHR0cHM6Ly9naXRodWIuY29tL1lhZmZsZS9Qb2xsYXJkc1Joby9ibG9iL21haW4vUG9sbGFyZHNSaG8uanMgKi8KCQljb25zdCBuID0gX3NlbGY7CgkJY29uc3QgbWF4U3RlcHMgPSBzbC50b0Zsb2F0KF9saW1pdCk7CgkJZnVuY3Rpb24gZ2NkKGEsIGIpIHsKCQkJd2hpbGUgKGIgIT09IDBuKSB7CgkJCQljb25zdCByID0gYSAlIGI7CgkJCQlhID0gYjsKCQkJCWIgPSByOwoJCQl9CgkJCXJldHVybiBhOwoJCX0KCQlmdW5jdGlvbiBmKHgsIGMsIG4pIHsKCQkJbGV0IHkgPSAoeCAqIHgpICUgbiArIGM7CgkJCXkgPSB5ID49IG4gPyB5IC0gbiA6IHk7CgkJCXJldHVybiB5OwoJCX0KCQlmdW5jdGlvbiBhYnNEaWZmKGEsIGIpIHsKCQkJcmV0dXJuIGEgPCBiID8gYiAtIGEgOiBhIC0gYjsKCQl9CgkJZnVuY3Rpb24gaW50ZXJuYWwobiwgeDAsIGMsIG1heFN0ZXBzKSB7CgkJCWxldCBoYXJlID0geDA7CgkJCWxldCBpID0gMDsKCQkJbGV0IHBvd2VyID0gMTsKCQkJbGV0IHByb2R1Y3QgPSAxbjsKCQkJbGV0IHByb2R1Y3RTdGFydEhhcmUgPSBoYXJlOwoJCQlsZXQgcHJvZHVjdFN0YXJ0U3RlcCA9IGk7CgkJCWxldCBjeWNsZUZvdW5kID0gZmFsc2U7CgkJCXdoaWxlIChpIDw9IG1heFN0ZXBzKSB7CgkJCQljb25zdCB0b3J0b2lzZSA9IGhhcmU7CgkJCQlkbyB7CgkJCQkJaGFyZSA9IGYoaGFyZSwgYywgbik7CgkJCQkJaSArPSAxOwoJCQkJCWlmIChpIDw9ICgocG93ZXIgKiAzKSA+PiAyKSkgewoJCQkJCQlwcm9kdWN0ID0gMW47CgkJCQkJCXByb2R1Y3RTdGFydEhhcmUgPSBoYXJlOwoJCQkJCQlwcm9kdWN0U3RhcnRTdGVwID0gaTsKCQkJCQl9IGVsc2UgewoJCQkJCQljb25zdCBkID0gYWJzRGlmZihoYXJlLCB0b3J0b2lzZSk7CgkJCQkJCWlmIChwcm9kdWN0ID09PSAxbikgewoJCQkJCQkJcHJvZHVjdCA9IGQ7CgkJCQkJCX0gZWxzZSB7CgkJCQkJCQlwcm9kdWN0ID0gKHByb2R1Y3QgKiBkKSAlIG47CgkJCQkJCX0KCQkJCQkJaWYgKGkgPT09IHBvd2VyIHx8IGkgJSAxMjggPT09IDAgfHwgY3ljbGVGb3VuZCkgewoJCQkJCQkJY29uc3QgZmFjdG9yID0gZ2NkKHByb2R1Y3QsIG4pOwoJCQkJCQkJaWYgKGZhY3RvciAhPT0gMW4pIHsKCQkJCQkJCQlpZiAoZmFjdG9yICE9PSBuKSB7CgkJCQkJCQkJCXJldHVybiBmYWN0b3I7CgkJCQkJCQkJfQoJCQkJCQkJCWlmIChjeWNsZUZvdW5kKSB7CgkJCQkJCQkJCXJldHVybiBuOwoJCQkJCQkJCX0KCQkJCQkJCQljeWNsZUZvdW5kID0gdHJ1ZTsKCQkJCQkJCQloYXJlID0gcHJvZHVjdFN0YXJ0SGFyZTsKCQkJCQkJCQlpID0gcHJvZHVjdFN0YXJ0U3RlcDsKCQkJCQkJCX0KCQkJCQkJCXByb2R1Y3QgPSAxbjsKCQkJCQkJCXByb2R1Y3RTdGFydEhhcmUgPSBoYXJlOwoJCQkJCQkJcHJvZHVjdFN0YXJ0U3RlcCA9IGk7CgkJCQkJCX0KCQkJCQl9CgkJCQl9IHdoaWxlIChpICE9PSBwb3dlcik7CgkJCQlwb3dlciA8PD0gMTsKCQkJfQoJCQlyZXR1cm4gMG47CgkJfQoJCWNvbnN0IHgwID0gMm47CgkJbGV0IGMgPSAwbjsKCQlsZXQgZyA9IG47CgkJZG8gewoJCQljICs9IDFuOwoJCQlpZiAoYyA+IG4pIHsKCQkJCXJldHVybiAwbjsKCQkJfQoJCQlnID0gaW50ZXJuYWwobiwgeDAsIGMsIG1heFN0ZXBzKTsKCQl9IHdoaWxlIChnID09PSBuKTsKCQlyZXR1cm4gZzsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _limit) {
    /* Primitive */
    const n = _self;
    const maxSteps = sl.toFloat(_limit);
    function gcd(a, b) {
      while (b !== 0n) {
        const r = a % b;
        a = b;
        b = r;
      }
      return a;
    }
    function f(x, c, n) {
      let y = (x * x) % n + c;
      y = y >= n ? y - n : y;
      return y;
    }
    function absDiff(a, b) {
      return a < b ? b - a : a - b;
    }
    function internal(n, x0, c, maxSteps) {
      let hare = x0;
      let i = 0;
      let power = 1;
      let product = 1n;
      let productStartHare = hare;
      let productStartStep = i;
      let cycleFound = false;
      while (i <= maxSteps) {
        const tortoise = hare;
        do {
          hare = f(hare, c, n);
          i += 1;
          if (i <= ((power * 3) >> 2)) {
            product = 1n;
            productStartHare = hare;
            productStartStep = i;
          } else {
            const d = absDiff(hare, tortoise);
            if (product === 1n) {
              product = d;
            } else {
              product = (product * d) % n;
            }
            if (i === power || i % 128 === 0 || cycleFound) {
              const factor = gcd(product, n);
              if (factor !== 1n) {
                if (factor !== n) {
                  return factor;
                }
                if (cycleFound) {
                  return n;
                }
                cycleFound = true;
                hare = productStartHare;
                i = productStartStep;
              }
              product = 1n;
              productStartHare = hare;
              productStartStep = i;
            }
          }
        } while (i !== power);
        power <<= 1;
      }
      return 0n;
    }
    const x0 = 2n;
    let c = 0n;
    let g = n;
    do {
      c += 1n;
      if (c > n) {
        return 0n;
      }
      g = internal(n, x0, c, maxSteps);
    } while (g === n);
    return g;
  }, ["self", "limit"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "Primes", [[
  ["isLucasProbablePrime"],
  ["n", "d"],
  "eyA6biA6ZCB8CgkJbGV0IHAgPSAxTDsKCQlsZXQgcSA9ICgxTCAtIGQpIC8vIDRMOwoJCWxldCB1ID0gMEw7CgkJbGV0IHYgPSAyTDsKCQlsZXQgdTIgPSAxTDsKCQlsZXQgdjIgPSAxTDsKCQlsZXQgcTIgPSAyTCAqIHE7CgkJbGV0IGJpdHMgPSBbXTsKCQlsZXQgdCA9IChuICsgMUwpIC8vIDJMOwoJCWxldCBoID0gMUw7CgkJewoJCQl0ID4gMEwKCQl9LndoaWxlVHJ1ZSB7CgkJCWJpdHMuYWRkISh0ICUgMkwpOwoJCQl0IDo9IHQgLy8gMkwKCQl9OwoJCXsKCQkJaCA8PSBiaXRzLnNpemUKCQl9LndoaWxlVHJ1ZSB7CgkJCXUyIDo9ICh1MiAqIHYyKSAlIG47CgkJCXYyIDo9ICgodjIgKiB2MikgLSBxMikgJSBuOwoJCQkoYml0c1toXSA9IDFMKS5pZlRydWUgewoJCQkJbGV0IHVPbGQgPSB1OwoJCQkJdSA6PSAodTIgKiB2KSArICh1ICogdjIpOwoJCQkJKHUgJSAyTCA9IDBMKS5pZkZhbHNlIHsKCQkJCQl1IDo9IHUgKyBuCgkJCQl9OwoJCQkJdSA6PSAodSAvLyAyTCkgJSBuOwoJCQkJdiA6PSAodjIgKiB2KSArICh1MiAqIHVPbGQgKiBkKTsKCQkJCSh2ICUgMkwgPSAwTCkuaWZGYWxzZSB7CgkJCQkJdiA6PSB2ICsgbgoJCQkJfTsKCQkJCXYgOj0gKHYgLy8gMkwpICUgbgoJCQl9OwoJCQkoaCA8IGJpdHMuc2l6ZSkuaWZUcnVlIHsKCQkJCXEgOj0gKHEgKiBxKSAlIG47CgkJCQlxMiA6PSBxICsgcQoJCQl9OwoJCQloIDo9IGggKyAxTAoJCX07CgkJdSA9IDBMCgl9",
  sl.annotateFunction(function (_n, _d) {
    /* Statements */
    let _p = 1n;
    let _q = _solidusSolidus_2(_hyphenMinus_2(1n, _d), 4n);
    let _u = 0n;
    let _v = 2n;
    let _u2 = 1n;
    let _v2 = 1n;
    let _q2 = _asterisk_2(2n, _q);
    let _bits = [];
    let _t = _solidusSolidus_2(_plusSign_2(_n, 1n), 2n);
    let _h = 1n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_t, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_bits, _percentSign_2(_t, 2n));
        return _t = _solidusSolidus_2(_t, 2n);
      }, []),
    );
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSignEqualsSign_2(_h, _size_1(_bits));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _u2 = _percentSign_2(_asterisk_2(_u2, _v2), _n);
        _v2 = _percentSign_2(_hyphenMinus_2(_asterisk_2(_v2, _v2), _q2), _n);
        _ifTrue_2(
          _equalsSign_2(_at_2(_bits, _h), 1n),
          sl.annotateFunction(function () {
            /* Statements */
            let _uOld = _u;
            _u = _plusSign_2(_asterisk_2(_u2, _v), _asterisk_2(_u, _v2));
            _ifFalse_2(
              _equalsSign_2(_percentSign_2(_u, 2n), 0n),
              sl.annotateFunction(function () {
                /* Statements */
                return _u = _plusSign_2(_u, _n);
              }, []),
            );
            _u = _percentSign_2(_solidusSolidus_2(_u, 2n), _n);
            _v = _plusSign_2(
              _asterisk_2(_v2, _v),
              _asterisk_2(_asterisk_2(_u2, _uOld), _d),
            );
            _ifFalse_2(
              _equalsSign_2(_percentSign_2(_v, 2n), 0n),
              sl.annotateFunction(function () {
                /* Statements */
                return _v = _plusSign_2(_v, _n);
              }, []),
            );
            return _v = _percentSign_2(_solidusSolidus_2(_v, 2n), _n);
          }, []),
        );
        _ifTrue_2(
          _lessThanSign_2(_h, _size_1(_bits)),
          sl.annotateFunction(function () {
            /* Statements */
            _q = _percentSign_2(_asterisk_2(_q, _q), _n);
            return _q2 = _plusSign_2(_q, _q);
          }, []),
        );
        return _h = _plusSign_2(_h, 1n);
      }, []),
    );
    return _equalsSign_2(_u, 0n);
  }, ["n", "d"]),
], [
  ["isLucasProbablePrime"],
  ["n"],
  "eyA6biB8CgkJKAoJCQluIDwgMkwgfCB7CgkJCQluLmlzRXZlbgoJCQl9CgkJKS5pZiB7CgkJCWZhbHNlCgkJfSB7CgkJCWxldCBkID0gbi5zZWxmcmlkZ2VNZXRob2RBOwoJCQlpc0x1Y2FzUHJvYmFibGVQcmltZShuLCBkKQoJCX0KCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _verticalLine_2(
        _lessThanSign_2(_n, 2n),
        sl.annotateFunction(function () {
          /* Statements */
          return _isEven_1(_n);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _d = _selfridgeMethodA_1(_n);
        return _isLucasProbablePrime_2(_n, _d);
      }, []),
    );
  }, ["n"]),
], [
  ["selfridgeMethodA"],
  ["n"],
  "eyA6biB8CgkJd2l0aFJldHVybiB7IDpyZXR1cm4vMSB8CgkJCWxldCBkID0gNUw7CgkJCW4uaXNQZXJmZWN0U3F1YXJlLmlmVHJ1ZSB7CgkJCQkwTC5yZXR1cm4KCQkJfTsKCQkJMUwudG9EbygxMDAwTCkgeyA6aSB8CgkJCQlsZXQganMgPSBkLmphY29iaVN5bWJvbChuKTsKCQkJCSgKCQkJCQlqcyA9IDBMICYgewoJCQkJCQlkLmFicyAhPSBuCgkJCQkJfQoJCQkJKS5pZlRydWUgewoJCQkJCTBMLnJldHVybgoJCQkJfTsKCQkJCShqcyA9IC0xTCkuaWZUcnVlIHsKCQkJCQlkLnJldHVybgoJCQkJfTsKCQkJCWQgOj0gKGQgPCAwTCkuaWYgeyAyTCAtIGQgfSB7IDBMIC0gKGQgKyAyTCkgfQoJCQl9OwoJCQkwTAoJCX0KCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      ); /* Statements */
      let _d = 5n;
      _ifTrue_2(
        _isPerfectSquare_1(_n),
        sl.annotateFunction(function () {
          /* Statements */
          return _return_1(0n);
        }, []),
      );
      _toDo_3(
        1n,
        1000n,
        sl.annotateFunction(function (_i) {
          /* Statements */
          let _js = _jacobiSymbol_2(_d, _n);
          _ifTrue_2(
            _ampersand_2(
              _equalsSign_2(_js, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                return _exclamationMarkEqualsSign_2(_abs_1(_d), _n);
              }, []),
            ),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1(0n);
            }, []),
          );
          _ifTrue_2(
            _equalsSign_2(_js, -1n),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1(_d);
            }, []),
          );
          return _d = _if_3(
            _lessThanSign_2(_d, 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return _hyphenMinus_2(2n, _d);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _hyphenMinus_2(0n, _plusSign_2(_d, 2n));
            }, []),
          );
        }, ["i"]),
      );
      return 0n;
    }, ["return/1"]));
  }, ["n"]),
]]);
_declareMethodList_3(["List"], "Primes", [[
  ["factoredInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ByaW1lRmFjdG9yaXphdGlvbi5pZiB7CgkJCXNlbGYucHJvZHVjdCB7IDplYWNoIHwKCQkJCWxldCBbcCwgZV0gPSBlYWNoOwoJCQkJZS5pc05lZ2F0aXZlLmlmIHsKCQkJCQlGcmFjdGlvbihwLCAxKSBeIGUKCQkJCX0gewoJCQkJCXAgXiBlCgkJCQl9CgkJCX0KCQl9IHsKCQkJc2VsZi5lcnJvcignTm90IHByaW1lIGZhY3Rvcml6YXRpb24nKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isPrimeFactorization_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _product_2(
          _self,
          sl.annotateFunction(function (_each) {
            /* Statements */
            let __SplVar4 = _assertIsOfSize_2(_each, 2n);
            let _p = _at_2(__SplVar4, 1n);
            let _e = _at_2(__SplVar4, 2n);
            return _if_3(
              _isNegative_1(_e),
              sl.annotateFunction(function () {
                /* Statements */
                return _circumflexAccent_2(_Fraction_2(_p, 1n), _e);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _circumflexAccent_2(_p, _e);
              }, []),
            );
          }, ["each"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Not prime factorization");
      }, []),
    );
  }, ["self"]),
], [
  ["isPrimeFactorization"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFttLCBuXSA9IHNlbGYuc2hhcGU7CgkJbiA9IDIgJiB7CgkJCXNlbGYuYWxsU2F0aXNmeSB7IDplYWNoIHwKCQkJCWxldCBbcCwgZV0gPSBlYWNoOwoJCQkJcC5pc1ByaW1lICYgewoJCQkJCWUuaXNJbnRlZ2VyVmFsdWVkTnVtYmVyCgkJCQl9CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar5 = _assertIsOfSize_2(_shape_1(_self), 2n);
    let _m = _at_2(__SplVar5, 1n);
    let _n = _at_2(__SplVar5, 2n);
    return _ampersand_2(
      _equalsSign_2(_n, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _allSatisfy_2(
          _self,
          sl.annotateFunction(function (_each) {
            /* Statements */
            let __SplVar6 = _assertIsOfSize_2(_each, 2n);
            let _p = _at_2(__SplVar6, 1n);
            let _e = _at_2(__SplVar6, 2n);
            return _ampersand_2(
              _isPrime_1(_p),
              sl.annotateFunction(function () {
                /* Statements */
                return _isIntegerValuedNumber_1(_e);
              }, []),
            );
          }, ["each"]),
        );
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["Float"], "Primes", [[
  ["isStrongProbablePrime"],
  ["n", "b"],
  "eyA6biA6YiB8CgkJbGV0IGQgPSBuIC0gMS4wOwoJCWxldCBzID0gMC4wOwoJCXsKCQkJZC5iaXRBbmQoMS4wKSA9IDAuMAoJCX0ud2hpbGVUcnVlIHsKCQkJcyA6PSBzICsgMS4wOwoJCQlkIDo9IGQuYml0U2hpZnRSaWdodFVuc2lnbmVkKDEuMCkgLyogSTMyICovCgkJfTsKCQl3aXRoUmV0dXJuIHsgOnJldHVybi8xIHwKCQkJbGV0IHggPSBwb3dlck1vZChiLCBkLCBuKTsKCQkJKAoJCQkJeCA9IDEuMCB8IHsKCQkJCQl4ID0gKG4gLSAxLjApCgkJCQl9CgkJCSkuaWZUcnVlIHsKCQkJCXRydWUucmV0dXJuCgkJCX07CgkJCTEuMC50b0RvKHMgLSAxLjApIHsgOnIgfAoJCQkJeCA6PSAoeCAqIHgpICUgbjsKCQkJCSh4ID0gMS4wKS5pZiB7CgkJCQkJZmFsc2UucmV0dXJuCgkJCQl9IHsKCQkJCQkoeCA9IChuIC0gMS4wKSkuaWZUcnVlIHsKCQkJCQkJdHJ1ZS5yZXR1cm4KCQkJCQl9CgkJCQl9CgkJCX07CgkJCWZhbHNlCgkJfQoJfQ==",
  sl.annotateFunction(function (_n, _b) {
    /* Statements */
    let _d = _hyphenMinus_2(_n, 1.0);
    let _s = 0.0;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_bitAnd_2(_d, 1.0), 0.0);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _s = _plusSign_2(_s, 1.0);
        return _d = _bitShiftRightUnsigned_2(_d, 1.0);
      }, []),
    );
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      ); /* Statements */
      let _x = _powerMod_3(_b, _d, _n);
      _ifTrue_2(
        _verticalLine_2(
          _equalsSign_2(_x, 1.0),
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_x, _hyphenMinus_2(_n, 1.0));
          }, []),
        ),
        sl.annotateFunction(function () {
          /* Statements */
          return _return_1(true);
        }, []),
      );
      _toDo_3(
        1.0,
        _hyphenMinus_2(_s, 1.0),
        sl.annotateFunction(function (_r) {
          /* Statements */
          _x = _percentSign_2(_asterisk_2(_x, _x), _n);
          return _if_3(
            _equalsSign_2(_x, 1.0),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1(false);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _ifTrue_2(
                _equalsSign_2(_x, _hyphenMinus_2(_n, 1.0)),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _return_1(true);
                }, []),
              );
            }, []),
          );
        }, ["r"]),
      );
      return false;
    }, ["return/1"]));
  }, ["n", "b"]),
], [
  ["isStrongProbablePrime"],
  ["n"],
  "eyA6biB8CgkJbi5pc1N0cm9uZ1Byb2JhYmxlUHJpbWUoMi4wKQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _isStrongProbablePrime_2(_n, 2.0);
  }, ["n"]),
]]);
