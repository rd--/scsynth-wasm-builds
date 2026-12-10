_declareType_6(
  "EmpiricalDistribution",
  false,
  "EmpiricalDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["empiricalData", "k"],
  null,
);
_declareMethodList_3(["EmpiricalDistribution"], "EmpiricalDistribution", [[
  ["cdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGsgPSBzZWxmLms7CgkJbGV0IGEgPSBzZWxmLmVtcGlyaWNhbERhdGEuc29ydGVkRWxlbWVudHM7CgkJbGV0IG4gPSBhLnNpemU7CgkJeyA6eCB8CgkJCWxldCBpID0gMTsKCQkJbGV0IHogPSAwOwoJCQl7CgkJCQlpIDw9IG4gJiB7CgkJCQkJYVtpXS5rZXkgPD0geAoJCQkJfQoJCQl9LndoaWxlVHJ1ZSB7CgkJCQl6IDo9IHogKyBhW2ldLnZhbHVlOwoJCQkJaSA6PSBpICsgMQoJCQl9OwoJCQl6IC8gawoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _k = _k_1(_self);
    let _a = _sortedElements_1(_empiricalData_1(_self));
    let _n = _size_1(_a);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      let _i = 1n;
      let _z = 0n;
      _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _ampersand_2(
            _lessThanSignEqualsSign_2(_i, _n),
            sl.annotateFunction(function () {
              /* Statements */
              return _lessThanSignEqualsSign_2(_key_1(_at_2(_a, _i)), _x);
            }, []),
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          _z = _plusSign_2(_z, _value_1(_at_2(_a, _i)));
          return _i = _plusSign_2(_i, 1n);
        }, []),
      );
      return _solidus_2(_z, _k);
    }, ["x"]);
  }, ["self"]),
], [
  ["inverseCdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG1heCA9IHNlbGYubWF4OwoJCWxldCBtaW4gPSBzZWxmLm1pbjsKCQlsZXQgZi8xID0gc2VsZi5jZGY7CgkJeyA6cCB8CgkJCShwID0gMCkuaWYgewoJCQkJbWluCgkJCX0gewoJCQkJKHAgPSAxKS5pZiB7CgkJCQkJbWF4CgkJCQl9IHsKCQkJCQlsZXQgaGlnaCA9IDI7CgkJCQkJbGV0IGxvdyA9IDAgLSBoaWdoOwoJCQkJCWxldCBpID0gMTY7CgkJCQkJewoJCQkJCQlmKGxvdykgPiBwCgkJCQkJfS53aGlsZVRydWUgewoJCQkJCQlsb3cgOj0gbG93ICsgbG93CgkJCQkJfTsKCQkJCQl7CgkJCQkJCWYoaGlnaCkgPCBwCgkJCQkJfS53aGlsZVRydWUgewoJCQkJCQloaWdoIDo9IGhpZ2ggKyBoaWdoCgkJCQkJfTsKCQkJCQl7CgkJCQkJCWkgIT0gMAoJCQkJCX0ud2hpbGVUcnVlIHsKCQkJCQkJbGV0IG1pZCA9IChoaWdoICsgbG93KSAvIDI7CgkJCQkJCShmKG1pZCkgPj0gcCkuaWYgewoJCQkJCQkJaGlnaCA6PSBtaWQKCQkJCQkJfSB7CgkJCQkJCQlsb3cgOj0gbWlkCgkJCQkJCX07CgkJCQkJCWkgOj0gaSAtIDEKCQkJCQl9OwoJCQkJCShoaWdoICsgbG93KSAvIDIKCQkJCX0KCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _max = _max_1(_self);
    let _min = _min_1(_self);
    let _f_1 = _cdf_1(_self);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return sl.annotateFunction(function (_p) {
      /* Statements */
      return _if_3(
        _equalsSign_2(_p, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _min;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _equalsSign_2(_p, 1n),
            sl.annotateFunction(function () {
              /* Statements */
              return _max;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              let _high = 2n;
              let _low = _hyphenMinus_2(0n, _high);
              let _i = 16n;
              _whileTrue_2(
                sl.annotateFunction(function () {
                  /* Statements */
                  return _greaterThanSign_2(_f_1(_low), _p);
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _low = _plusSign_2(_low, _low);
                }, []),
              );
              _whileTrue_2(
                sl.annotateFunction(function () {
                  /* Statements */
                  return _lessThanSign_2(_f_1(_high), _p);
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _high = _plusSign_2(_high, _high);
                }, []),
              );
              _whileTrue_2(
                sl.annotateFunction(function () {
                  /* Statements */
                  return _exclamationMarkEqualsSign_2(_i, 0n);
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  let _mid = _solidus_2(_plusSign_2(_high, _low), 2n);
                  _if_3(
                    _greaterThanSignEqualsSign_2(_f_1(_mid), _p),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _high = _mid;
                    }, []),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _low = _mid;
                    }, []),
                  );
                  return _i = _hyphenMinus_2(_i, 1n);
                }, []),
              );
              return _solidus_2(_plusSign_2(_high, _low), 2n);
            }, []),
          );
        }, []),
      );
    }, ["p"]);
  }, ["self"]),
], [
  ["maximum", "max"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lbXBpcmljYWxEYXRhLm1heAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _max_1(_empiricalData_1(_self));
  }, ["self"]),
], [
  ["minimum", "min"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lbXBpcmljYWxEYXRhLm1pbgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _min_1(_empiricalData_1(_self));
  }, ["self"]),
], [
  ["randomVariate"],
  ["self", "r", "shape"],
  "eyA6c2VsZiA6ciA6c2hhcGUgfAoJCXNlbGYuZW1waXJpY2FsRGF0YS5yYW5kb21DaG9pY2Uociwgc2hhcGUpCgl9",
  sl.annotateFunction(function (_self, _r, _shape) {
    /* Statements */
    return _randomChoice_3(_empiricalData_1(_self), _r, _shape);
  }, ["self", "r", "shape"]),
]]);
_declareMethodList_3(["List"], "EmpiricalDistribution", [[
  ["EmpiricalDistribution"],
  ["d"],
  "eyA6ZCB8CgkJbmV3RW1waXJpY2FsRGlzdHJpYnV0aW9uKCkKCQkuaW5pdGlhbGl6ZVNsb3RzKE11bHRpc2V0KGQsID09KSwgZC5zaXplKQoJfQ==",
  sl.annotateFunction(function (_d) {
    /* Statements */
    return _initializeSlots_3(
      _newEmpiricalDistribution_0(),
      _Multiset_2(_d, _equalsSignEqualsSign_2),
      _size_1(_d),
    );
  }, ["d"]),
]]);
_declareMethodList_3(["Map"], "EmpiricalDistribution", [[
  ["EmpiricalDistribution"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGIgPSBNdWx0aXNldChzZWxmKTsKCQluZXdFbXBpcmljYWxEaXN0cmlidXRpb24oKQoJCS5pbml0aWFsaXplU2xvdHMoCgkJCWIsCgkJCWIuc3VtCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _b = _Multiset_1(_self);
    return _initializeSlots_3(_newEmpiricalDistribution_0(), _b, _sum_1(_b));
  }, ["self"]),
]]);
