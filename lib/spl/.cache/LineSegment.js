_declareType_6("LineSegment", false, "LineSegment", ["@Object", "@Equal"], [
  "u",
  "v",
], "List");
_declareMethodList_3(["LineSegment"], "LineSegment", [[
  ["arcLength"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51LmV1Y2xpZGVhbkRpc3RhbmNlKHNlbGYudikKCX0=",
  function (_self) {
    return _euclideanDistance_2(_u_1(_self), _v_1(_self));
  },
], [
  ["at"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCWluZGV4LmNhc2VPZihbCgkJCTEgLT4geyBzZWxmLnUgfSwKCQkJMiAtPiB7IHNlbGYudiB9CgkJXSkKCX0=",
  function (_self, _index) {
    return _caseOf_2(_index, [
      _hyphenMinusGreaterThanSign_2(1n, function () {
        return _u_1(_self);
      }),
      _hyphenMinusGreaterThanSign_2(2n, function () {
        return _v_1(_self);
      }),
    ]);
  },
], [
  ["boundingBox"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5taW5NYXgKCX0=",
  function (_self) {
    return _minMax_1(_vertexCoordinates_1(_self));
  },
], [
  ["centroid"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5taWRwb2ludAoJfQ==",
  function (_self) {
    return _midpoint_1(_self);
  },
], [["dimension"], ["self"], "eyA6c2VsZiB8CgkJMQoJfQ==", function (_self) {
  return 1n;
}], [
  ["distance"],
  ["self", "aPoint"],
  "eyA6c2VsZiA6YVBvaW50IHwKCQlbc2VsZi51LCBzZWxmLnZdLnBvaW50TGluZURpc3RhbmNlKGFQb2ludCkKCX0=",
  function (_self, _aPoint) {
    return _pointLineDistance_2([_u_1(_self), _v_1(_self)], _aPoint);
  },
], [
  ["embeddingDimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51LnNpemUKCX0=",
  function (_self) {
    return _size_1(_u_1(_self));
  },
], [
  ["includes"],
  ["self", "aPoint"],
  "eyA6c2VsZiA6YVBvaW50IHwKCQlzZWxmLmRpc3RhbmNlKGFQb2ludCkuaXNWZXJ5Q2xvc2UoMCkKCX0=",
  function (_self, _aPoint) {
    return _isVeryClose_2(_distance_2(_self, _aPoint), 0n);
  },
], [
  ["midpoint"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYudSwgc2VsZi52XS5taWRwb2ludAoJfQ==",
  function (_self) {
    return _midpoint_1([_u_1(_self), _v_1(_self)]);
  },
], [
  ["project"],
  ["self", "projection"],
  "eyA6c2VsZiA6cHJvamVjdGlvbiB8CgkJbGV0IGYvMSA9IHByb2plY3Rpb24udW5hcnlGdW5jdGlvbjsKCQlMaW5lU2VnbWVudCgKCQkJZihzZWxmLnUpLAoJCQlmKHNlbGYudikKCQkpCgl9",
  function (_self, _projection) {
    let _f_1 = _unaryFunction_1(_projection);
    sl.splArityCheck(
      _f_1,
      1,
      "Initializer: _f_1",
    );
    return _LineSegment_2(_f_1(_u_1(_self)), _f_1(_v_1(_self)));
  },
], [
  ["svgFragment"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJTGluZShbc2VsZi51LCBzZWxmLnZdKS5zdmdGcmFnbWVudChvcHRpb25zKQoJfQ==",
  function (_self, _options) {
    return _svgFragment_2(_Line_1([_u_1(_self), _v_1(_self)]), _options);
  },
], [
  ["vertexCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYudSwgc2VsZi52XQoJfQ==",
  function (_self) {
    return [_u_1(_self), _v_1(_self)];
  },
], [["vertexCount"], ["self"], "eyA6c2VsZiB8CgkJMgoJfQ==", function (_self) {
  return 2n;
}]]);
_declareMethodList_3(["List"], "LineSegment", [[
  ["LineSegment"],
  ["u", "v"],
  "eyA6dSA6diB8CgkJdW5jaGVja2VkTGluZVNlZ21lbnQodSwgdikKCX0=",
  function (_u, _v) {
    return _uncheckedLineSegment_2(_u, _v);
  },
], [
  ["LineSegment"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdE1hdHJpeE9yRWxlbWVudHdpc2UgeyA6bSB8CgkJCWxldCBbYSwgYl0gPSBtOwoJCQlMaW5lU2VnbWVudChhLCBiKQoJCX0KCX0=",
  function (_self) {
    return _atMatrixOrElementwise_2(_self, function (_m) {
      let __SplVar1 = _assertIsOfSize_2(_m, 2n);
      let _a = _at_2(__SplVar1, 1n);
      let _b = _at_2(__SplVar1, 2n);
      return _LineSegment_2(_a, _b);
    });
  },
], [
  ["connectLineSegments"],
  ["self", "eq/2"],
  "eyA6c2VsZiA6ZXEvMiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXsKCQkJc2VsZi5pc0VtcHR5Lm5vdAoJCX0ud2hpbGVUcnVlIHsKCQkJbGV0IGwgPSBzZWxmWzFdOwoJCQlsZXQgW3AsIHFdID0gbDsKCQkJbGV0IGkgPSAxOwoJCQlzZWxmLnJlbW92ZUF0ISgxKTsKCQkJewoJCQkJaSA8PSBzZWxmLnNpemUKCQkJfS53aGlsZVRydWUgewoJCQkJbGV0IFthLCBiXSA9IHNlbGZbaV07CgkJCQlsZXQgbWF0Y2hlZCA9IHRydWU7CgkJCQllcShwLCBhKS5pZiB7CgkJCQkJbC5hZGRGaXJzdCEoYik7CgkJCQkJcCA6PSBiCgkJCQl9IHsKCQkJCQllcShwLCBiKS5pZiB7CgkJCQkJCWwuYWRkRmlyc3QhKGEpOwoJCQkJCQlwIDo9IGEKCQkJCQl9IHsKCQkJCQkJZXEocSwgYSkuaWYgewoJCQkJCQkJbC5hZGRMYXN0IShiKTsKCQkJCQkJCXEgOj0gYgoJCQkJCQl9IHsKCQkJCQkJCWVxKHEsIGIpLmlmIHsKCQkJCQkJCQlsLmFkZExhc3QhKGEpOwoJCQkJCQkJCXEgOj0gYQoJCQkJCQkJfSB7CgkJCQkJCQkJbWF0Y2hlZCA6PSBmYWxzZQoJCQkJCQkJfQoJCQkJCQl9CgkJCQkJfQoJCQkJfTsKCQkJCW1hdGNoZWQuaWYgewoJCQkJCXNlbGYucmVtb3ZlQXQhKGkpOwoJCQkJCWkgOj0gMQoJCQkJfSB7CgkJCQkJaSA6PSBpICsgMQoJCQkJfQoJCQl9OwoJCQlhbnN3ZXIuYWRkIShsKQoJCX07CgkJYW5zd2VyCgl9",
  function (_self, _eq_2) {
    sl.splArityCheck(
      _eq_2,
      2,
      "Function definition: _self, _eq_2",
    );

    let _answer = [];
    _whileTrue_2(function () {
      return _not_1(_isEmpty_1(_self));
    }, function () {
      let _l = _at_2(_self, 1n);
      let __SplVar2 = _assertIsOfSize_2(_l, 2n);
      let _p = _at_2(__SplVar2, 1n);
      let _q = _at_2(__SplVar2, 2n);
      let _i = 1n;
      _removeAtInPlace_2(_self, 1n);
      _whileTrue_2(function () {
        return _lessThanSignEqualsSign_2(_i, _size_1(_self));
      }, function () {
        let __SplVar3 = _assertIsOfSize_2(_at_2(_self, _i), 2n);
        let _a = _at_2(__SplVar3, 1n);
        let _b = _at_2(__SplVar3, 2n);
        let _matched = true;
        _if_3(_eq_2(_p, _a), function () {
          _addFirstInPlace_2(_l, _b);
          return _p = _b;
        }, function () {
          return _if_3(_eq_2(_p, _b), function () {
            _addFirstInPlace_2(_l, _a);
            return _p = _a;
          }, function () {
            return _if_3(_eq_2(_q, _a), function () {
              _addLastInPlace_2(_l, _b);
              return _q = _b;
            }, function () {
              return _if_3(_eq_2(_q, _b), function () {
                _addLastInPlace_2(_l, _a);
                return _q = _a;
              }, function () {
                return _matched = false;
              });
            });
          });
        });
        return _if_3(_matched, function () {
          _removeAtInPlace_2(_self, _i);
          return _i = 1n;
        }, function () {
          return _i = _plusSign_2(_i, 1n);
        });
      });
      return _addInPlace_2(_answer, _l);
    });
    return _answer;
  },
]]);
