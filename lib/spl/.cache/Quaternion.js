/*  Requires: Complex  */

_declareType_6(
  "Quaternion",
  false,
  "Quaternion",
  ["@Object", "@Store", "@Equal", "@Number"],
  ["components"],
  "List",
);
_declareMethodList_3(["Quaternion"], "Quaternion", [[
  ["absoluteValue", "abs"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hYnNvbHV0ZVZhbHVlU3F1YXJlLnNxcnQKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sqrt_1(_absoluteValueSquare_1(_self));
  }, ["self"]),
], [
  ["absoluteValueSquare", "absSquare"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb21wb25lbnRzLnNxdWFyZS5zdW0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sum_1(_square_1(_components_1(_self)));
  }, ["self"]),
], [
  ["adaptToFractionAndApply"],
  ["self", "aFraction", "aFunction/2"],
  "eyA6c2VsZiA6YUZyYWN0aW9uIDphRnVuY3Rpb24vMiB8CgkJYUZ1bmN0aW9uKAoJCQlRdWF0ZXJuaW9uKFthRnJhY3Rpb24sIDAsIDAsIDBdKSwKCQkJc2VsZgoJCSkKCX0=",
  sl.annotateFunction(function (_self, _aFraction, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFraction, _aFunction_2",
    ); /* Statements */
    return _aFunction_2(_Quaternion_1([_aFraction, 0n, 0n, 0n]), _self);
  }, ["self", "aFraction", "aFunction/2"]),
], [
  ["adaptToNumberAndApply"],
  ["self", "aNumber", "aFunction/2"],
  "eyA6c2VsZiA6YU51bWJlciA6YUZ1bmN0aW9uLzIgfAoJCWFGdW5jdGlvbigKCQkJUXVhdGVybmlvbihbYU51bWJlciwgMCwgMCwgMF0pLAoJCQlzZWxmCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _aNumber, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aNumber, _aFunction_2",
    ); /* Statements */
    return _aFunction_2(_Quaternion_1([_aNumber, 0n, 0n, 0n]), _self);
  }, ["self", "aNumber", "aFunction/2"]),
], [
  ["conjugate"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjLCBkXSA9IHNlbGYuY29tcG9uZW50czsKCQlRdWF0ZXJuaW9uKFthLCBiLi0sIGMuLSwgZC4tXSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_components_1(_self), 4n);
    let _a = _at_2(__SplVar1, 1n);
    let _b = _at_2(__SplVar1, 2n);
    let _c = _at_2(__SplVar1, 3n);
    let _d = _at_2(__SplVar1, 4n);
    return _Quaternion_1([
      _a,
      _hyphenMinus_1(_b),
      _hyphenMinus_1(_c),
      _hyphenMinus_1(_d),
    ]);
  }, ["self"]),
], [
  ["divide", "solidus"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmlzUXVhdGVybmlvbi5pZiB7CgkJCXNlbGYgKiBhbk9iamVjdC5yZWNpcHJvY2FsCgkJfSB7CgkJCWFuT2JqZWN0LmFkYXB0VG9RdWF0ZXJuaW9uQW5kQXBwbHkoc2VsZiwgZGl2aWRlLzIpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _if_3(
      _isQuaternion_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _asterisk_2(_self, _reciprocal_1(_anObject));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToQuaternionAndApply_3(_anObject, _self, _divide_2);
      }, []),
    );
  }, ["self", "anObject"]),
], [
  ["imaginary"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb21wb25lbnRzLmNvcHlGcm9tVG8oMiwgNCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _copyFromTo_3(_components_1(_self), 2n, 4n);
  }, ["self"]),
], [
  ["isCloseBy"],
  ["self", "anObject", "epsilon"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmVwc2lsb24gfAoJCWFuT2JqZWN0LmlzUXVhdGVybmlvbiAmIHsKCQkJc2VsZi5jb21wb25lbnRzLmlzRXF1YWxCeSgKCQkJCWFuT2JqZWN0LmNvbXBvbmVudHMKCQkJKSB7IDphIDpiIHwKCQkJCWEuaXNDbG9zZUJ5KGIsIGVwc2lsb24pCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _anObject, _epsilon) {
    /* Statements */
    return _ampersand_2(
      _isQuaternion_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _isEqualBy_3(
          _components_1(_self),
          _components_1(_anObject),
          sl.annotateFunction(function (_a, _b) {
            /* Statements */
            return _isCloseBy_3(_a, _b, _epsilon);
          }, ["a", "b"]),
        );
      }, []),
    );
  }, ["self", "anObject", "epsilon"]),
], [
  ["isEqualBy"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlhbk9iamVjdC5pc051bWJlci5pZiB7CgkJCWFuT2JqZWN0LmlzUXVhdGVybmlvbi5pZiB7CgkJCQlhRnVuY3Rpb24oc2VsZi5jb21wb25lbnRzLCBhbk9iamVjdC5jb21wb25lbnRzKQoJCQl9IHsKCQkJCWFuT2JqZWN0LmFkYXB0VG9RdWF0ZXJuaW9uQW5kQXBwbHkoc2VsZiwgYUZ1bmN0aW9uLzIpCgkJCX0KCQl9IHsKCQkJZmFsc2UKCQl9Cgl9",
  sl.annotateFunction(function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    ); /* Statements */
    return _if_3(
      _isNumber_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isQuaternion_1(_anObject),
          sl.annotateFunction(function () {
            /* Statements */
            return _aFunction_2(_components_1(_self), _components_1(_anObject));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _adaptToQuaternionAndApply_3(_anObject, _self, _aFunction_2);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
    );
  }, ["self", "anObject", "aFunction/2"]),
], [
  ["isHamiltonianInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb21wb25lbnRzLmFsbFNhdGlzZnkoCgkJCWlzSW50ZWdlclZhbHVlZE51bWJlci8xCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allSatisfy_2(_components_1(_self), _isIntegerValuedNumber_1);
  }, ["self"]),
], [
  ["isRealValuedNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbWFnaW5hcnkuaXNPcmlnaW4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isOrigin_1(_imaginary_1(_self));
  }, ["self"]),
], [
  ["isZero"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb21wb25lbnRzLmlzT3JpZ2luCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isOrigin_1(_components_1(_self));
  }, ["self"]),
], [
  ["matrixForm"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjLCBkXSA9IHNlbGYuY29tcG9uZW50czsKCQlbCgkJCVthLkooYiksIGMuSihkKV0sCgkJCVtjLi0uSihkKSwgYS5KKGIuLSldCgkJXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar2 = _assertIsOfSize_2(_components_1(_self), 4n);
    let _a = _at_2(__SplVar2, 1n);
    let _b = _at_2(__SplVar2, 2n);
    let _c = _at_2(__SplVar2, 3n);
    let _d = _at_2(__SplVar2, 4n);
    return [[_J_2(_a, _b), _J_2(_c, _d)], [
      _J_2(_hyphenMinus_1(_c), _d),
      _J_2(_a, _hyphenMinus_1(_b)),
    ]];
  }, ["self"]),
], [
  ["negate", "hyphenMinus"],
  ["self"],
  "eyA6c2VsZiB8CgkJUXVhdGVybmlvbihzZWxmLmNvbXBvbmVudHMubmVnYXRlKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Quaternion_1(_negate_1(_components_1(_self)));
  }, ["self"]),
], [
  ["norm"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hYnMKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _abs_1(_self);
  }, ["self"]),
], [
  ["normalize"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1plcm8uaWYgewoJCQlzZWxmLnplcm8KCQl9IHsKCQkJc2VsZiAvIHNlbGYuYWJzCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _zero_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(_self, _abs_1(_self));
      }, []),
    );
  }, ["self"]),
], [
  ["one"],
  ["self"],
  "eyA6c2VsZiB8CgkJUXVhdGVybmlvbihbMS4wLCAwLjAsIDAuMCwgMC4wXSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Quaternion_1([1.0, 0.0, 0.0, 0.0]);
  }, ["self"]),
], [
  ["plus", "plusSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmlzUXVhdGVybmlvbi5pZiB7CgkJCVF1YXRlcm5pb24oc2VsZi5jb21wb25lbnRzICsgYW5PYmplY3QuY29tcG9uZW50cykKCQl9IHsKCQkJYW5PYmplY3QuYWRhcHRUb1F1YXRlcm5pb25BbmRBcHBseShzZWxmLCBwbHVzLzIpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _if_3(
      _isQuaternion_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _Quaternion_1(
          _plusSign_2(_components_1(_self), _components_1(_anObject)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToQuaternionAndApply_3(_anObject, _self, _plus_2);
      }, []),
    );
  }, ["self", "anObject"]),
], [
  ["real"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb21wb25lbnRzLmF0KDEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_components_1(_self), 1n);
  }, ["self"]),
], [
  ["realImaginary"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYucmVhbCwgc2VsZi5pbWFnaW5hcnldCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_real_1(_self), _imaginary_1(_self)];
  }, ["self"]),
], [
  ["reciprocal"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1plcm8uaWYgewoJCQlzZWxmLmVycm9yKCdyZWNpcHJvY2FsOiB6ZXJvIGRpdmlkZScpCgkJfSB7CgkJCXNlbGYuY29uanVnYXRlICogKDEgLyBzZWxmLmFic1NxdWFyZSkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "reciprocal: zero divide");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _asterisk_2(
          _conjugate_1(_self),
          _solidus_2(1n, _absSquare_1(_self)),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["sign"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb21wb25lbnRzLmlzT3JpZ2luLmlmIHsKCQkJMAoJCX0gewoJCQlRdWF0ZXJuaW9uKHNlbGYuY29tcG9uZW50cyAvIHNlbGYubm9ybSkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isOrigin_1(_components_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _Quaternion_1(_solidus_2(_components_1(_self), _norm_1(_self)));
      }, []),
    );
  }, ["self"]),
], [
  ["square"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIHNlbGYKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _self);
  }, ["self"]),
], [
  ["subtract", "hyphenMinus"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmlzUXVhdGVybmlvbi5pZiB7CgkJCVF1YXRlcm5pb24oc2VsZi5jb21wb25lbnRzICsgYW5PYmplY3QuY29tcG9uZW50cykKCQl9IHsKCQkJYW5PYmplY3QuYWRhcHRUb1F1YXRlcm5pb25BbmRBcHBseShzZWxmLCBzdWJ0cmFjdC8yKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _if_3(
      _isQuaternion_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _Quaternion_1(
          _plusSign_2(_components_1(_self), _components_1(_anObject)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToQuaternionAndApply_3(_anObject, _self, _subtract_2);
      }, []),
    );
  }, ["self", "anObject"]),
], [
  ["times", "asterisk"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmlzUXVhdGVybmlvbi5pZiB7CgkJCWxldCBbYSwgYiwgYywgZF0gPSBzZWxmLmNvbXBvbmVudHM7CgkJCWxldCBbcCwgcSwgciwgc10gPSBhbk9iamVjdC5jb21wb25lbnRzOwoJCQlRdWF0ZXJuaW9uKAoJCQkJWwoJCQkJCSgoYSAqIHApIC0gKGIgKiBxKSAtIChjICogcikgLSAoZCAqIHMpKSwKCQkJCQkoKGEgKiBxKSArIChiICogcCkgKyAoYyAqIHMpIC0gKGQgKiByKSksCgkJCQkJKChhICogcikgLSAoYiAqIHMpICsgKGMgKiBwKSArIChkICogcSkpLAoJCQkJCSgoYSAqIHMpICsgKGIgKiByKSAtIChjICogcSkgKyAoZCAqIHApKQoJCQkJXQoJCQkpCgkJfSB7CgkJCWFuT2JqZWN0LmFkYXB0VG9RdWF0ZXJuaW9uQW5kQXBwbHkoc2VsZiwgdGltZXMvMikKCQl9Cgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _if_3(
      _isQuaternion_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar3 = _assertIsOfSize_2(_components_1(_self), 4n);
        let _a = _at_2(__SplVar3, 1n);
        let _b = _at_2(__SplVar3, 2n);
        let _c = _at_2(__SplVar3, 3n);
        let _d = _at_2(__SplVar3, 4n);
        let __SplVar4 = _assertIsOfSize_2(_components_1(_anObject), 4n);
        let _p = _at_2(__SplVar4, 1n);
        let _q = _at_2(__SplVar4, 2n);
        let _r = _at_2(__SplVar4, 3n);
        let _s = _at_2(__SplVar4, 4n);
        return _Quaternion_1([
          _hyphenMinus_2(
            _hyphenMinus_2(
              _hyphenMinus_2(_asterisk_2(_a, _p), _asterisk_2(_b, _q)),
              _asterisk_2(_c, _r),
            ),
            _asterisk_2(_d, _s),
          ),
          _hyphenMinus_2(
            _plusSign_2(
              _plusSign_2(_asterisk_2(_a, _q), _asterisk_2(_b, _p)),
              _asterisk_2(_c, _s),
            ),
            _asterisk_2(_d, _r),
          ),
          _plusSign_2(
            _plusSign_2(
              _hyphenMinus_2(_asterisk_2(_a, _r), _asterisk_2(_b, _s)),
              _asterisk_2(_c, _p),
            ),
            _asterisk_2(_d, _q),
          ),
          _plusSign_2(
            _hyphenMinus_2(
              _plusSign_2(_asterisk_2(_a, _s), _asterisk_2(_b, _r)),
              _asterisk_2(_c, _q),
            ),
            _asterisk_2(_d, _p),
          ),
        ]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToQuaternionAndApply_3(_anObject, _self, _times_2);
      }, []),
    );
  }, ["self", "anObject"]),
], [
  ["zero"],
  ["self"],
  "eyA6c2VsZiB8CgkJUXVhdGVybmlvbihbMC4wLCAwLjAsIDAuMCwgMC4wXSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Quaternion_1([0.0, 0.0, 0.0, 0.0]);
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Quaternion", [[
  ["Quaternion", "listToQuaternion"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdFZlY3Rvck9yRWxlbWVudHdpc2UgeyA6ZWFjaCB8CgkJCShlYWNoLnNpemUgPSA0KS5pZkZhbHNlIHsKCQkJCXNlbGYuZXJyb3IoJ1F1YXRlcm5pb24nKQoJCQl9OwoJCQl1bmNoZWNrZWRRdWF0ZXJuaW9uKGVhY2gpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        _ifFalse_2(
          _equalsSign_2(_size_1(_each), 4n),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "Quaternion");
          }, []),
        );
        return _uncheckedQuaternion_1(_each);
      }, ["each"]),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["@Number"], "Quaternion", [[
  ["Quaternion"],
  ["a", "b", "c", "d"],
  "eyA6YSA6YiA6YyA6ZCB8CgkJUXVhdGVybmlvbigKCQkJRmxvYXRbYSwgYiwgYywgZF0KCQkpCgl9",
  sl.annotateFunction(function (_a, _b, _c, _d) {
    /* Statements */
    return _Quaternion_1(_Float_1([_a, _b, _c, _d]));
  }, ["a", "b", "c", "d"]),
], [
  ["adaptToQuaternionAndApply"],
  ["self", "aQuaternion", "aFunction/2"],
  "eyA6c2VsZiA6YVF1YXRlcm5pb24gOmFGdW5jdGlvbi8yIHwKCQlhRnVuY3Rpb24oCgkJCWFRdWF0ZXJuaW9uLAoJCQlzZWxmLnRvUXVhdGVybmlvbgoJCSkKCX0=",
  sl.annotateFunction(function (_self, _aQuaternion, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aQuaternion, _aFunction_2",
    ); /* Statements */
    return _aFunction_2(_aQuaternion, _toQuaternion_1(_self));
  }, ["self", "aQuaternion", "aFunction/2"]),
], [
  ["isHamiltonianInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0ludGVnZXJWYWx1ZWROdW1iZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isIntegerValuedNumber_1(_self);
  }, ["self"]),
], [
  ["toQuaternion", "realToQuaternion"],
  ["a"],
  "eyA6YSB8CgkJbGV0IHplcm8gPSBhLnplcm87CgkJUXVhdGVybmlvbihbYSwgemVybywgemVybywgemVyb10pCgl9",
  sl.annotateFunction(function (_a) {
    /* Statements */
    let _zero = _zero_1(_a);
    return _Quaternion_1([_a, _zero, _zero, _zero]);
  }, ["a"]),
]]);
_declareMethodList_3(["@Collection"], "Quaternion", [[
  ["adaptToQuaternionAndApply"],
  ["self", "aQuaternion", "aFunction/2"],
  "eyA6c2VsZiA6YVF1YXRlcm5pb24gOmFGdW5jdGlvbi8yIHwKCQlzZWxmLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCWFRdWF0ZXJuaW9uLmFGdW5jdGlvbihlYWNoKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aQuaternion, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aQuaternion, _aFunction_2",
    ); /* Statements */
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _aFunction_2(_aQuaternion, _each);
      }, ["each"]),
    );
  }, ["self", "aQuaternion", "aFunction/2"]),
]]);
_declareMethodList_3(["Complex"], "Quaternion", [[
  ["toQuaternion", "complexToQuaternion"],
  ["self"],
  "eyA6c2VsZiB8CgkJUXVhdGVybmlvbihbc2VsZi5yZWFsLCBzZWxmLmltYWdpbmFyeSwgMCwgMF0pCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Quaternion_1([_real_1(_self), _imaginary_1(_self), 0n, 0n]);
  }, ["self"]),
]]);
