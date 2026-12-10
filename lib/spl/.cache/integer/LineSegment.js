_declareType_6("LineSegment", false, "LineSegment", ["@Object", "@Equal"], [
  "u",
  "v",
], "List");
_declareMethodList_3(["LineSegment"], "LineSegment", [[
  ["arcLength"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51LmV1Y2xpZGVhbkRpc3RhbmNlKHNlbGYudikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _euclideanDistance_2(_u_1(_self), _v_1(_self));
  }, ["self"]),
], [
  ["at"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCWluZGV4LmNhc2VPZihbCgkJCTEgLT4geyBzZWxmLnUgfSwKCQkJMiAtPiB7IHNlbGYudiB9CgkJXSkKCX0=",
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    return _caseOf_2(_index, [
      _hyphenMinusGreaterThanSign_2(
        1n,
        sl.annotateFunction(function () {
          /* Statements */
          return _u_1(_self);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        2n,
        sl.annotateFunction(function () {
          /* Statements */
          return _v_1(_self);
        }, []),
      ),
    ]);
  }, ["self", "index"]),
], [
  ["boundingBox"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5taW5NYXgKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _minMax_1(_vertexCoordinates_1(_self));
  }, ["self"]),
], [
  ["centroid"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5taWRwb2ludAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _midpoint_1(_self);
  }, ["self"]),
], [
  ["dimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJMQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return 1n;
  }, ["self"]),
], [
  ["distance"],
  ["self", "aPoint"],
  "eyA6c2VsZiA6YVBvaW50IHwKCQlbc2VsZi51LCBzZWxmLnZdLnBvaW50TGluZURpc3RhbmNlKGFQb2ludCkKCX0=",
  sl.annotateFunction(function (_self, _aPoint) {
    /* Statements */
    return _pointLineDistance_2([_u_1(_self), _v_1(_self)], _aPoint);
  }, ["self", "aPoint"]),
], [
  ["embeddingDimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51LnNpemUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_u_1(_self));
  }, ["self"]),
], [
  ["includes"],
  ["self", "aPoint"],
  "eyA6c2VsZiA6YVBvaW50IHwKCQlzZWxmLmRpc3RhbmNlKGFQb2ludCkuaXNWZXJ5Q2xvc2UoMCkKCX0=",
  sl.annotateFunction(function (_self, _aPoint) {
    /* Statements */
    return _isVeryClose_2(_distance_2(_self, _aPoint), 0n);
  }, ["self", "aPoint"]),
], [
  ["midpoint"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYudSwgc2VsZi52XS5taWRwb2ludAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _midpoint_1([_u_1(_self), _v_1(_self)]);
  }, ["self"]),
], [
  ["project"],
  ["self", "projection"],
  "eyA6c2VsZiA6cHJvamVjdGlvbiB8CgkJbGV0IGYvMSA9IHByb2plY3Rpb24udW5hcnlGdW5jdGlvbjsKCQlMaW5lU2VnbWVudCgKCQkJZihzZWxmLnUpLAoJCQlmKHNlbGYudikKCQkpCgl9",
  sl.annotateFunction(function (_self, _projection) {
    /* Statements */
    let _f_1 = _unaryFunction_1(_projection);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _LineSegment_2(_f_1(_u_1(_self)), _f_1(_v_1(_self)));
  }, ["self", "projection"]),
], [
  ["svgFragment"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJTGluZShbc2VsZi51LCBzZWxmLnZdKS5zdmdGcmFnbWVudChvcHRpb25zKQoJfQ==",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    return _svgFragment_2(_Line_1([_u_1(_self), _v_1(_self)]), _options);
  }, ["self", "options"]),
], [
  ["vertexCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYudSwgc2VsZi52XQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_u_1(_self), _v_1(_self)];
  }, ["self"]),
], [
  ["vertexCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJMgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return 2n;
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "LineSegment", [[
  ["LineSegment"],
  ["u", "v"],
  "eyA6dSA6diB8CgkJdW5jaGVja2VkTGluZVNlZ21lbnQodSwgdikKCX0=",
  sl.annotateFunction(function (_u, _v) {
    /* Statements */
    return _uncheckedLineSegment_2(_u, _v);
  }, ["u", "v"]),
], [
  ["LineSegment"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdE1hdHJpeE9yRWxlbWVudHdpc2UgeyA6bSB8CgkJCWxldCBbYSwgYl0gPSBtOwoJCQlMaW5lU2VnbWVudChhLCBiKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atMatrixOrElementwise_2(
      _self,
      sl.annotateFunction(function (_m) {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_m, 2n);
        let _a = _at_2(__SplVar1, 1n);
        let _b = _at_2(__SplVar1, 2n);
        return _LineSegment_2(_a, _b);
      }, ["m"]),
    );
  }, ["self"]),
], [
  ["connectLineSegments"],
  ["self", "eq/2"],
  "eyA6c2VsZiA6ZXEvMiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXsKCQkJc2VsZi5pc0VtcHR5Lm5vdAoJCX0ud2hpbGVUcnVlIHsKCQkJbGV0IGwgPSBzZWxmWzFdOwoJCQlsZXQgW3AsIHFdID0gbDsKCQkJbGV0IGkgPSAxOwoJCQlzZWxmLnJlbW92ZUF0ISgxKTsKCQkJewoJCQkJaSA8PSBzZWxmLnNpemUKCQkJfS53aGlsZVRydWUgewoJCQkJbGV0IFthLCBiXSA9IHNlbGZbaV07CgkJCQlsZXQgbWF0Y2hlZCA9IHRydWU7CgkJCQllcShwLCBhKS5pZiB7CgkJCQkJbC5hZGRGaXJzdCEoYik7CgkJCQkJcCA6PSBiCgkJCQl9IHsKCQkJCQllcShwLCBiKS5pZiB7CgkJCQkJCWwuYWRkRmlyc3QhKGEpOwoJCQkJCQlwIDo9IGEKCQkJCQl9IHsKCQkJCQkJZXEocSwgYSkuaWYgewoJCQkJCQkJbC5hZGRMYXN0IShiKTsKCQkJCQkJCXEgOj0gYgoJCQkJCQl9IHsKCQkJCQkJCWVxKHEsIGIpLmlmIHsKCQkJCQkJCQlsLmFkZExhc3QhKGEpOwoJCQkJCQkJCXEgOj0gYQoJCQkJCQkJfSB7CgkJCQkJCQkJbWF0Y2hlZCA6PSBmYWxzZQoJCQkJCQkJfQoJCQkJCQl9CgkJCQkJfQoJCQkJfTsKCQkJCW1hdGNoZWQuaWYgewoJCQkJCXNlbGYucmVtb3ZlQXQhKGkpOwoJCQkJCWkgOj0gMQoJCQkJfSB7CgkJCQkJaSA6PSBpICsgMQoJCQkJfQoJCQl9OwoJCQlhbnN3ZXIuYWRkIShsKQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self, _eq_2) {
    sl.splArityCheck(
      _eq_2,
      2,
      "Function definition: _self, _eq_2",
    ); /* Statements */
    let _answer = [];
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _not_1(_isEmpty_1(_self));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _l = _at_2(_self, 1n);
        let __SplVar2 = _assertIsOfSize_2(_l, 2n);
        let _p = _at_2(__SplVar2, 1n);
        let _q = _at_2(__SplVar2, 2n);
        let _i = 1n;
        _removeAtInPlace_2(_self, 1n);
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_i, _size_1(_self));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let __SplVar3 = _assertIsOfSize_2(_at_2(_self, _i), 2n);
            let _a = _at_2(__SplVar3, 1n);
            let _b = _at_2(__SplVar3, 2n);
            let _matched = true;
            _if_3(
              _eq_2(_p, _a),
              sl.annotateFunction(function () {
                /* Statements */
                _addFirstInPlace_2(_l, _b);
                return _p = _b;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _if_3(
                  _eq_2(_p, _b),
                  sl.annotateFunction(function () {
                    /* Statements */
                    _addFirstInPlace_2(_l, _a);
                    return _p = _a;
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _if_3(
                      _eq_2(_q, _a),
                      sl.annotateFunction(function () {
                        /* Statements */
                        _addLastInPlace_2(_l, _b);
                        return _q = _b;
                      }, []),
                      sl.annotateFunction(function () {
                        /* Statements */
                        return _if_3(
                          _eq_2(_q, _b),
                          sl.annotateFunction(function () {
                            /* Statements */
                            _addLastInPlace_2(_l, _a);
                            return _q = _a;
                          }, []),
                          sl.annotateFunction(function () {
                            /* Statements */
                            return _matched = false;
                          }, []),
                        );
                      }, []),
                    );
                  }, []),
                );
              }, []),
            );
            return _if_3(
              _matched,
              sl.annotateFunction(function () {
                /* Statements */
                _removeAtInPlace_2(_self, _i);
                return _i = 1n;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _i = _plusSign_2(_i, 1n);
              }, []),
            );
          }, []),
        );
        return _addInPlace_2(_answer, _l);
      }, []),
    );
    return _answer;
  }, ["self", "eq/2"]),
]]);
