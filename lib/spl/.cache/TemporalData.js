_declareType_6("TemporalData", false, "TemporalData", ["@Object", "@Equal"], [
  "valueList",
  "timeList",
], "List");
_declareMethodList_3(["TemporalData"], "TemporalData", [[
  ["TimeSeries"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHYgPSBzZWxmLnZhbHVlTGlzdDsKCQlsZXQgdCA9IHNlbGYudGltZUxpc3Q7CgkJKHQuc2l6ZSA9IDEpLmlmIHsKCQkJVGltZVNlcmllcyh2WzFdLCB0WzFdKQoJCX0gewoJCQl0LmFsbEVxdWFsLmlmIHsKCQkJCVRpbWVTZXJpZXMoCgkJCQkJc2VsZi52YWx1ZUxpc3QudHJhbnNwb3NlLAoJCQkJCXNlbGYudGltZUxpc3QuYW55T25lCgkJCQkpCgkJCX0gewoJCQkJc2VsZi5lcnJvcignVGltZVNlcmllczogbm9uLXVuaWZvcm0gdGltZUxpc3QnKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _v = _valueList_1(_self);
    let _t = _timeList_1(_self);
    return _if_3(
      _equalsSign_2(_size_1(_t), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _TimeSeries_2(_at_2(_v, 1n), _at_2(_t, 1n));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _allEqual_1(_t),
          sl.annotateFunction(function () {
            /* Statements */
            return _TimeSeries_2(
              _transpose_1(_valueList_1(_self)),
              _anyOne_1(_timeList_1(_self)),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "TimeSeries: non-uniform timeList");
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["dataPointCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52YWx1ZUxpc3QuY29sbGVjdChzaXplLzEpLnN1bQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sum_1(_collect_2(_valueList_1(_self), _size_1));
  }, ["self"]),
], [
  ["denseScatterPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXRoTGlzdC5jYXRlbmF0ZS5kZW5zZVNjYXR0ZXJQbG90Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _denseScatterPlot_1(_catenate_1(_pathList_1(_self)));
  }, ["self"]),
], [
  ["discretePlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXRoTGlzdC5kaXNjcmV0ZVBsb3QKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _discretePlot_1(_pathList_1(_self));
  }, ["self"]),
], [
  ["isRegularlySampled"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50aW1lTGlzdC5hbGxTYXRpc2Z5KGlzUmVndWxhcmx5U3BhY2VkLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allSatisfy_2(_timeList_1(_self), _isRegularlySpaced_1);
  }, ["self"]),
], [
  ["linePlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXRoTGlzdC5saW5lUGxvdAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _linePlot_1(_pathList_1(_self));
  }, ["self"]),
], [
  ["minimumTimeIncrement"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50aW1lTGlzdC5jb2xsZWN0KG1pbmltdW1EaWZmZXJlbmNlLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_timeList_1(_self), _minimumDifference_1);
  }, ["self"]),
], [
  ["pathCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52YWx1ZUxpc3Quc2l6ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_valueList_1(_self));
  }, ["self"]),
], [
  ["pathList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50aW1lTGlzdC53aXRoQ29sbGVjdCgKCQkJc2VsZi52YWx1ZUxpc3QKCQkpIHsgOmkgOmogfAoJCQlbaSwgal0udHJhbnNwb3NlCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _withCollect_3(
      _timeList_1(_self),
      _valueList_1(_self),
      sl.annotateFunction(function (_i, _j) {
        /* Statements */
        return _transpose_1([_i, _j]);
      }, ["i", "j"]),
    );
  }, ["self"]),
], [
  ["resample"],
  ["self", "t"],
  "eyA6c2VsZiA6dCB8CgkJbGV0IGsgPSBzZWxmLnBhdGhDb3VudDsKCQlsZXQgeCA9IHNlbGYudGltZUxpc3Q7CgkJbGV0IHkgPSBzZWxmLnZhbHVlTGlzdDsKCQkodC5zaXplID0gaykuaWYgewoJCQlUZW1wb3JhbERhdGEoCgkJCQkxTC50byhrKS5jb2xsZWN0IHsgOmkgfAoJCQkJCXRbaV0uY29sbGVjdCgKCQkJCQkJbGluZWFySW50ZXJwb2xhdG9yKHhbaV0sIHlbaV0pCgkJCQkJKQoJCQkJfSwKCQkJCXQKCQkJKQoJCX0gewoJCQlzZWxmLmVycm9yKCdyZXNhbXBsZTogc2l6ZSBtaXNtYXRjaCcpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _t) {
    /* Statements */
    let _k = _pathCount_1(_self);
    let _x = _timeList_1(_self);
    let _y = _valueList_1(_self);
    return _if_3(
      _equalsSign_2(_size_1(_t), _k),
      sl.annotateFunction(function () {
        /* Statements */
        return _TemporalData_2(
          _collect_2(
            _to_2(1n, _k),
            sl.annotateFunction(function (_i) {
              /* Statements */
              return _collect_2(
                _at_2(_t, _i),
                _linearInterpolator_2(_at_2(_x, _i), _at_2(_y, _i)),
              );
            }, ["i"]),
          ),
          _t,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "resample: size mismatch");
      }, []),
    );
  }, ["self", "t"]),
], [
  ["scatterPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXRoTGlzdC5zY2F0dGVyUGxvdAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _scatterPlot_1(_pathList_1(_self));
  }, ["self"]),
], [
  ["stepPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXRoTGlzdC5zdGVwUGxvdAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _stepPlot_1(_pathList_1(_self));
  }, ["self"]),
], [
  ["timelinePlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50aW1lTGlzdC50aW1lbGluZVBsb3QKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _timelinePlot_1(_timeList_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "TemporalData", [[
  ["TemporalData"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHQgPSBbXTsKCQlsZXQgdiA9IFtdOwoJCXNlbGYuZG8geyA6ZWFjaCB8CgkJCWxldCBbaSwgal0gPSBlYWNoLnRyYW5zcG9zZTsKCQkJdC5hZGQhKGkpOwoJCQl2LmFkZCEoaikKCQl9OwoJCVRlbXBvcmFsRGF0YSh2LCB0KQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _t = [];
    let _v = [];
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_transpose_1(_each), 2n);
        let _i = _at_2(__SplVar1, 1n);
        let _j = _at_2(__SplVar1, 2n);
        _addInPlace_2(_t, _i);
        return _addInPlace_2(_v, _j);
      }, ["each"]),
    );
    return _TemporalData_2(_v, _t);
  }, ["self"]),
], [
  ["TemporalData"],
  ["v", "t"],
  "eyA6diA6dCB8CgkJKHYuc2l6ZSA9IHQuc2l6ZSkuaWYgewoJCQl1bmNoZWNrZWRUZW1wb3JhbERhdGEodiwgdCkKCQl9IHsKCQkJW3YsIHRdLmVycm9yKCdUZW1wb3JhbERhdGE6IHNpemUgbWlzbWF0Y2gnKQoJCX0KCX0=",
  sl.annotateFunction(function (_v, _t) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_size_1(_v), _size_1(_t)),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedTemporalData_2(_v, _t);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2([_v, _t], "TemporalData: size mismatch");
      }, []),
    );
  }, ["v", "t"]),
]]);
_declareMethodList_3(["Function"], "TemporalData", [[
  ["regularTemporalData"],
  ["aFunction/1", "timeSpecificationList"],
  "eyA6YUZ1bmN0aW9uLzEgOnRpbWVTcGVjaWZpY2F0aW9uTGlzdCB8CgkJVGVtcG9yYWxEYXRhKAoJCQl0aW1lU3BlY2lmaWNhdGlvbkxpc3QuY29sbGVjdCB7IDp0aW1lU3BlY2lmaWNhdGlvbiB8CgkJCQlsZXQgW3RNaW4sIHRNYXgsIHRTdGVwXSA9IHRpbWVTcGVjaWZpY2F0aW9uOwoJCQkJbGV0IHRpbWVMaXN0ID0gW3RNaW4sIHRNaW4gKyB0U3RlcCAuLiB0TWF4XTsKCQkJCVsKCQkJCQl0aW1lTGlzdCwKCQkJCQlhRnVuY3Rpb24odGltZUxpc3QpCgkJCQldLnRyYW5zcG9zZQoJCQl9CgkJKQoJfQ==",
  sl.annotateFunction(function (_aFunction_1, _timeSpecificationList) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _aFunction_1, _timeSpecificationList",
    ); /* Statements */
    return _TemporalData_1(
      _collect_2(
        _timeSpecificationList,
        sl.annotateFunction(function (_timeSpecification) {
          /* Statements */
          let __SplVar2 = _assertIsOfSize_2(_timeSpecification, 3n);
          let _tMin = _at_2(__SplVar2, 1n);
          let _tMax = _at_2(__SplVar2, 2n);
          let _tStep = _at_2(__SplVar2, 3n);
          let _timeList = _listThenTo_3(
            _tMin,
            _plusSign_2(_tMin, _tStep),
            _tMax,
          );
          return _transpose_1([_timeList, _aFunction_1(_timeList)]);
        }, ["timeSpecification"]),
      ),
    );
  }, ["aFunction/1", "timeSpecificationList"]),
]]);
