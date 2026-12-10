_declareType_6(
  "TimeSeries",
  false,
  "TimeSeries",
  [
    "@Object",
    "@Store",
    "@Equal",
    "@Do",
    "@At",
    "@Indices",
    "@Put",
    "@Collection",
  ],
  ["values", "times"],
  "List",
);
_declareMethodList_3(["TimeSeries"], "TimeSeries", [[
  ["akimaInterpolator"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50aW1lcy5ha2ltYUludGVycG9sYXRvcigKCQkJc2VsZi52YWx1ZXMKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _akimaInterpolator_2(_times_1(_self), _values_1(_self));
  }, ["self"]),
], [
  ["associations"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYuYXNzb2NpYXRpb25zRG8geyA6ZWFjaCB8CgkJCWFuc3dlci5hZGQhKGVhY2gpCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _associationsDo_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _each);
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["associationsDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYua2V5c0FuZFZhbHVlc0RvIHsgOnQgOnYgfAoJCQlhRnVuY3Rpb24odCAtPiB2KQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _keysAndValuesDo_2(
      _self,
      sl.annotateFunction(function (_t, _v) {
        /* Statements */
        return _aFunction_1(_hyphenMinusGreaterThanSign_2(_t, _v));
      }, ["t", "v"]),
    );
  }, ["self", "aFunction/1"]),
], [
  ["atIfAbsent"],
  ["self", "time", "ifAbsent/0"],
  "eyA6c2VsZiA6dGltZSA6aWZBYnNlbnQvMCB8CgkJc2VsZi52YWx1ZXMuYXQoCgkJCXNlbGYudGltZXMuaW5kZXhPZklmQWJzZW50KHRpbWUsIGlmQWJzZW50LzApCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _time, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _time, _ifAbsent_0",
    ); /* Statements */
    return _at_2(
      _values_1(_self),
      _indexOfIfAbsent_3(_times_1(_self), _time, _ifAbsent_0),
    );
  }, ["self", "time", "ifAbsent/0"]),
], [
  ["collect"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCVRpbWVTZXJpZXMoCgkJCXNlbGYudmFsdWVzLmNvbGxlY3QoYUZ1bmN0aW9uLzEpLAoJCQlzZWxmLnRpbWVzCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _TimeSeries_2(
      _collect_2(_values_1(_self), _aFunction_1),
      _times_1(_self),
    );
  }, ["self", "aFunction/1"]),
], [
  ["cubicSplineInterpolator"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50aW1lcy5jdWJpY1NwbGluZUludGVycG9sYXRvcigKCQkJc2VsZi52YWx1ZXMKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cubicSplineInterpolator_2(_times_1(_self), _values_1(_self));
  }, ["self"]),
], [
  ["discretePlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXRoLmRpc2NyZXRlUGxvdAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _discretePlot_1(_path_1(_self));
  }, ["self"]),
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYudmFsdWVzLmRvKGFGdW5jdGlvbi8xKQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _do_2(_values_1(_self), _aFunction_1);
  }, ["self", "aFunction/1"]),
], [
  ["firstTime"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50aW1lcy5maXJzdAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _first_1(_times_1(_self));
  }, ["self"]),
], [
  ["firstValue"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52YWx1ZXMuZmlyc3QKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _first_1(_values_1(_self));
  }, ["self"]),
], [
  ["indices", "keys"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50aW1lcwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _times_1(_self);
  }, ["self"]),
], [
  ["interpolation"],
  ["self", "method"],
  "eyA6c2VsZiA6bWV0aG9kIHwKCQlsZXQgZi8yID0gbWV0aG9kLm5hbWVkSW50ZXJwb2xhdG9yRnVuY3Rpb247CgkJbGV0IHggPSBzZWxmLnRpbWVzOwoJCWxldCB5ID0gc2VsZi52YWx1ZXM7CgkJZih4LCB5KQoJfQ==",
  sl.annotateFunction(function (_self, _method) {
    /* Statements */
    let _f_2 = _namedInterpolatorFunction_1(_method);
    sl.splArityCheck(_f_2, 2, "Initializer: _f_2");
    let _x = _times_1(_self);
    let _y = _values_1(_self);
    return _f_2(_x, _y);
  }, ["self", "method"]),
], [
  ["isMultivariate"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52YWx1ZURpbWVuc2lvbnMgPiAxCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _greaterThanSign_2(_valueDimensions_1(_self), 1n);
  }, ["self"]),
], [
  ["isRegularlySampled"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50aW1lcy5pc1JlZ3VsYXJseVNwYWNlZAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isRegularlySpaced_1(_times_1(_self));
  }, ["self"]),
], [
  ["keysAndValuesDo"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYudGltZXMud2l0aERvKHNlbGYudmFsdWVzLCBhRnVuY3Rpb24vMikKCX0=",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Statements */
    return _withDo_3(_times_1(_self), _values_1(_self), _aFunction_2);
  }, ["self", "aFunction/2"]),
], [
  ["keysDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYudGltZXMuZG8oYUZ1bmN0aW9uLzEpCgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _do_2(_times_1(_self), _aFunction_1);
  }, ["self", "aFunction/1"]),
], [
  ["lastTime"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50aW1lcy5sYXN0Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _last_1(_times_1(_self));
  }, ["self"]),
], [
  ["lastValue"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52YWx1ZXMubGFzdAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _last_1(_values_1(_self));
  }, ["self"]),
], [
  ["linePlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXRoLmxpbmVQbG90Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _linePlot_1(_path_1(_self));
  }, ["self"]),
], [
  ["linearInterpolator"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50aW1lcy5saW5lYXJJbnRlcnBvbGF0b3IoCgkJCXNlbGYudmFsdWVzCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _linearInterpolator_2(_times_1(_self), _values_1(_self));
  }, ["self"]),
], [
  ["merge"],
  ["self", "aTimeSeries", "resolveConflict/2"],
  "eyA6c2VsZiA6YVRpbWVTZXJpZXMgOnJlc29sdmVDb25mbGljdC8yIHwKCQlsZXQgbGhzID0gc2VsZi5wYXRoOwoJCWxldCByaHMgPSBhVGltZVNlcmllcy5wYXRoOwoJCWxldCBpMiA9IDE7CgkJbGV0IHQyID0gcmhzWzFdWzFdOwoJCWxldCBrMiA9IHJocy5zaXplOwoJCWxldCBuZXh0UmhzID0gewoJCQlsZXQgeCA9IHJoc1tpMl1bMl07CgkJCWkyIDo9IGkyICsgMTsKCQkJKGkyIDw9IGsyKS5pZlRydWUgewoJCQkJdDIgOj0gcmhzW2kyXVsxXQoJCQl9OwoJCQl4CgkJfTsKCQlsZXQgYW5zd2VyID0gW107CgkJbGhzLmRvIHsgOmVhY2ggfAoJCQlsZXQgW3QxLCB2MV0gPSBlYWNoOwoJCQl7CgkJCQl0MiA8IHQxICYgewoJCQkJCWkyIDw9IGsyCgkJCQl9CgkJCX0ud2hpbGVUcnVlIHsKCQkJCWFuc3dlci5hZGQhKFt0MiwgbmV4dFJocygpXSkKCQkJfTsKCQkJKHQxID0gdDIpLmlmIHsKCQkJCWxldCByID0gcmVzb2x2ZUNvbmZsaWN0KHYxLCBuZXh0UmhzKCkpOwoJCQkJYW5zd2VyLmFkZCEoW3QxLCByXSkKCQkJfSB7CgkJCQlhbnN3ZXIuYWRkIShbdDEsIHYxXSkKCQkJfQoJCX07CgkJaTIudG9EbyhyaHMuc2l6ZSkgeyA6aSB8CgkJCWFuc3dlci5hZGQhKHJoc1tpXSkKCQl9OwoJCVRpbWVTZXJpZXMoYW5zd2VyKQoJfQ==",
  sl.annotateFunction(function (_self, _aTimeSeries, _resolveConflict_2) {
    sl.splArityCheck(
      _resolveConflict_2,
      2,
      "Function definition: _self, _aTimeSeries, _resolveConflict_2",
    ); /* Statements */
    let _lhs = _path_1(_self);
    let _rhs = _path_1(_aTimeSeries);
    let _i2 = 1n;
    let _t2 = _at_2(_at_2(_rhs, 1n), 1n);
    let _k2 = _size_1(_rhs);
    let _nextRhs_0 = sl.annotateFunction(function () {
      /* Statements */
      let _x = _at_2(_at_2(_rhs, _i2), 2n);
      _i2 = _plusSign_2(_i2, 1n);
      _ifTrue_2(
        _lessThanSignEqualsSign_2(_i2, _k2),
        sl.annotateFunction(function () {
          /* Statements */
          return _t2 = _at_2(_at_2(_rhs, _i2), 1n);
        }, []),
      );
      return _x;
    }, []);
    sl.splArityCheck(_nextRhs_0, 0, "Initializer: _nextRhs_0");
    let _answer = [];
    _do_2(
      _lhs,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_each, 2n);
        let _t1 = _at_2(__SplVar1, 1n);
        let _v1 = _at_2(__SplVar1, 2n);
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _lessThanSign_2(_t2, _t1),
              sl.annotateFunction(function () {
                /* Statements */
                return _lessThanSignEqualsSign_2(_i2, _k2);
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, [_t2, _nextRhs_0()]);
          }, []),
        );
        return _if_3(
          _equalsSign_2(_t1, _t2),
          sl.annotateFunction(function () {
            /* Statements */
            let _r = _resolveConflict_2(_v1, _nextRhs_0());
            return _addInPlace_2(_answer, [_t1, _r]);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, [_t1, _v1]);
          }, []),
        );
      }, ["each"]),
    );
    _toDo_3(
      _i2,
      _size_1(_rhs),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _addInPlace_2(_answer, _at_2(_rhs, _i));
      }, ["i"]),
    );
    return _TimeSeries_1(_answer);
  }, ["self", "aTimeSeries", "resolveConflict/2"]),
], [
  ["merge"],
  ["self", "aTimeSeries"],
  "eyA6c2VsZiA6YVRpbWVTZXJpZXMgfAoJCXNlbGYubWVyZ2UoYVRpbWVTZXJpZXMpIHsgOmxocyA6cmhzIHwKCQkJc2VsZi5lcnJvcignbWVyZ2U6IGNvbmZsaWN0JykKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aTimeSeries) {
    /* Statements */
    return _merge_3(
      _self,
      _aTimeSeries,
      sl.annotateFunction(function (_lhs, _rhs) {
        /* Statements */
        return _error_2(_self, "merge: conflict");
      }, ["lhs", "rhs"]),
    );
  }, ["self", "aTimeSeries"]),
], [
  ["minimumTimeIncrement"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50aW1lcy5taW5pbXVtRGlmZmVyZW5jZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _minimumDifference_1(_times_1(_self));
  }, ["self"]),
], [
  ["nearestNeighbourInterpolator"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50aW1lcy5uZWFyZXN0TmVpZ2hib3VySW50ZXJwb2xhdG9yKAoJCQlzZWxmLnZhbHVlcwoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _nearestNeighbourInterpolator_2(_times_1(_self), _values_1(_self));
  }, ["self"]),
], [
  ["path"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYudGltZXMsIHNlbGYudmFsdWVzXS50cmFuc3Bvc2UKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _transpose_1([_times_1(_self), _values_1(_self)]);
  }, ["self"]),
], [
  ["pathComponents"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGsgPSBzZWxmLnZhbHVlRGltZW5zaW9uczsKCQkoayA9IDEpLmlmIHsKCQkJc2VsZi5lcnJvcigncGF0aENvbXBvbmVudHM6IG5vdCBtdWx0aXZhcmlhdGUnKQoJCX0gewoJCQlsZXQgdCA9IHNlbGYudGltZXM7CgkJCWxldCB2ID0gc2VsZi52YWx1ZXMudHJhbnNwb3NlOwoJCQkxLnRvKGspLmNvbGxlY3QgeyA6aSB8CgkJCQlUaW1lU2VyaWVzKHZbaV0sIHQpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _k = _valueDimensions_1(_self);
    return _if_3(
      _equalsSign_2(_k, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "pathComponents: not multivariate");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _t = _times_1(_self);
        let _v = _transpose_1(_values_1(_self));
        return _collect_2(
          _to_2(1n, _k),
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _TimeSeries_2(_at_2(_v, _i), _t);
          }, ["i"]),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["pathLength"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaXplCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_self);
  }, ["self"]),
], [
  ["putInPlace"],
  ["self", "time", "item"],
  "eyA6c2VsZiA6dGltZSA6aXRlbSB8CgkJbGV0IHZhbHVlcyA9IHNlbGYudmFsdWVzOwoJCWxldCB0aW1lcyA9IHNlbGYudGltZXM7CgkJbGV0IGluZGV4ID0gdGltZXMuYmluYXJ5U2VhcmNoUmlnaHRtb3N0KHRpbWUpOwoJCShpbmRleCA8PSB0aW1lcy5zaXplICYgeyB0aW1lc1tpbmRleF0gPSB0aW1lIH0pLmlmIHsKCQkJdmFsdWVzW2luZGV4XSA6PSBpdGVtCgkJfSB7CgkJCXZhbHVlcy5hZGRCZWZvcmVJbmRleCEoaXRlbSwgaW5kZXgpOwoJCQl0aW1lcy5hZGRCZWZvcmVJbmRleCEodGltZSwgaW5kZXgpCgkJfTsKCQlpdGVtCgl9",
  sl.annotateFunction(function (_self, _time, _item) {
    /* Statements */
    let _values = _values_1(_self);
    let _times = _times_1(_self);
    let _index = _binarySearchRightmost_2(_times, _time);
    _if_3(
      _ampersand_2(
        _lessThanSignEqualsSign_2(_index, _size_1(_times)),
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_at_2(_times, _index), _time);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _putInPlace_3(_values, _index, _item);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addBeforeIndexInPlace_3(_values, _item, _index);
        return _addBeforeIndexInPlace_3(_times, _time, _index);
      }, []),
    );
    return _item;
  }, ["self", "time", "item"]),
], [
  ["resample"],
  ["self", "t"],
  "eyA6c2VsZiA6dCB8CgkJbGV0IHggPSBzZWxmLnRpbWVzOwoJCWxldCB5ID0gc2VsZi52YWx1ZXM7CgkJVGltZVNlcmllcygKCQkJdC5jb2xsZWN0KGxpbmVhckludGVycG9sYXRvcih4LCB5KSksCgkJCXQKCQkpCgl9",
  sl.annotateFunction(function (_self, _t) {
    /* Statements */
    let _x = _times_1(_self);
    let _y = _values_1(_self);
    return _TimeSeries_2(_collect_2(_t, _linearInterpolator_2(_x, _y)), _t);
  }, ["self", "t"]),
], [
  ["resample"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHQxID0gc2VsZi5maXJzdFRpbWU7CgkJbGV0IHQyID0gc2VsZi5sYXN0VGltZTsKCQlsZXQgZHQgPSBzZWxmLm1pbmltdW1UaW1lSW5jcmVtZW50OwoJCXNlbGYucmVzYW1wbGUoW3QxLCB0MSArIGR0IC4uIHQyXSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _t1 = _firstTime_1(_self);
    let _t2 = _lastTime_1(_self);
    let _dt = _minimumTimeIncrement_1(_self);
    return _resample_2(_self, _listThenTo_3(_t1, _plusSign_2(_t1, _dt), _t2));
  }, ["self"]),
], [
  ["rescale"],
  ["self", "b"],
  "eyA6c2VsZiA6YiB8CgkJbGV0IHQgPSBzZWxmLnRpbWVzOwoJCVRpbWVTZXJpZXMoCgkJCXNlbGYudmFsdWVzLAoJCQl0LnJlc2NhbGUoW3QuZmlyc3QsIHQubGFzdF0sIGIpCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _b) {
    /* Statements */
    let _t = _times_1(_self);
    return _TimeSeries_2(
      _values_1(_self),
      _rescale_3(_t, [_first_1(_t), _last_1(_t)], _b),
    );
  }, ["self", "b"]),
], [
  ["scatterPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXRoLnNjYXR0ZXJQbG90Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _scatterPlot_1(_path_1(_self));
  }, ["self"]),
], [
  ["shift"],
  ["self", "x"],
  "eyA6c2VsZiA6eCB8CgkJVGltZVNlcmllcygKCQkJc2VsZi52YWx1ZXMsCgkJCXNlbGYudGltZXMgKyB4CgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _x) {
    /* Statements */
    return _TimeSeries_2(_values_1(_self), _plusSign_2(_times_1(_self), _x));
  }, ["self", "x"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52YWx1ZXMuc2l6ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_values_1(_self));
  }, ["self"]),
], [
  ["timelinePlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50aW1lcy50aW1lbGluZVBsb3QKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _timelinePlot_1(_times_1(_self));
  }, ["self"]),
], [
  ["valueDimensions"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHYgPSBzZWxmLnZhbHVlcy5hbnlPbmU7CgkJdi5pc0xpc3QuaWYgewoJCQl2LnNpemUKCQl9IHsKCQkJMQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _v = _anyOne_1(_values_1(_self));
    return _if_3(
      _isList_1(_v),
      sl.annotateFunction(function () {
        /* Statements */
        return _size_1(_v);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
    );
  }, ["self"]),
], [
  ["valuesDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYudmFsdWVzLmRvKGFGdW5jdGlvbi8xKQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _do_2(_values_1(_self), _aFunction_1);
  }, ["self", "aFunction/1"]),
], [
  ["window"],
  ["self", "startTime", "endTime"],
  "eyA6c2VsZiA6c3RhcnRUaW1lIDplbmRUaW1lIHwKCQlsZXQgdCA9IHNlbGYudGltZXM7CgkJbGV0IGkgPSB0LmRldGVjdEluZGV4IHsgOmVhY2ggfCBlYWNoID49IHN0YXJ0VGltZSB9OwoJCWxldCBqID0gdC5kZXRlY3RJbmRleFN0YXJ0aW5nQXQoIHsgOmVhY2ggfCBlYWNoID49IGVuZFRpbWUgfSwgaSk7CgkJVGltZVNlcmllcygKCQkJdC5jb3B5RnJvbVRvKGksIGopLAoJCQlzZWxmLnZhbHVlcy5jb3B5RnJvbVRvKGksIGopCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _startTime, _endTime) {
    /* Statements */
    let _t = _times_1(_self);
    let _i = _detectIndex_2(
      _t,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _greaterThanSignEqualsSign_2(_each, _startTime);
      }, ["each"]),
    );
    let _j = _detectIndexStartingAt_3(
      _t,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _greaterThanSignEqualsSign_2(_each, _endTime);
      }, ["each"]),
      _i,
    );
    return _TimeSeries_2(
      _copyFromTo_3(_t, _i, _j),
      _copyFromTo_3(_values_1(_self), _i, _j),
    );
  }, ["self", "startTime", "endTime"]),
]]);
_declareMethodList_3(["List"], "TimeSeries", [[
  ["TimeSeries"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFttLCBuXSA9IHNlbGYuc2hhcGU7CgkJKG4gPSAyKS5pZiB7CgkJCWxldCBbdCwgdl0gPSBzZWxmLnRyYW5zcG9zZTsKCQkJVGltZVNlcmllcyh2LCB0KQoJCX0gewoJCQlzZWxmLmVycm9yKCdUaW1lU2VyaWVzOiBub3QgdHdvLWNvbHVtbiBtYXRyaXgnKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar2 = _assertIsOfSize_2(_shape_1(_self), 2n);
    let _m = _at_2(__SplVar2, 1n);
    let _n = _at_2(__SplVar2, 2n);
    return _if_3(
      _equalsSign_2(_n, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar3 = _assertIsOfSize_2(_transpose_1(_self), 2n);
        let _t = _at_2(__SplVar3, 1n);
        let _v = _at_2(__SplVar3, 2n);
        return _TimeSeries_2(_v, _t);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "TimeSeries: not two-column matrix");
      }, []),
    );
  }, ["self"]),
], [
  ["TimeSeries"],
  ["values", "times"],
  "eyA6dmFsdWVzIDp0aW1lcyB8CgkJdW5jaGVja2VkVGltZVNlcmllcyh2YWx1ZXMsIHRpbWVzKQoJfQ==",
  sl.annotateFunction(function (_values, _times) {
    /* Statements */
    return _uncheckedTimeSeries_2(_values, _times);
  }, ["values", "times"]),
]]);
_declareMethodList_3(["List"], "TimeSeries", [[
  ["isRegularlySampled"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ZlY3Rvci5pZiB7CgkJCXRydWUKCQl9IHsKCQkJc2VsZi5pc01hdHJpeC5pZiB7CgkJCQlsZXQgW20sIG5dID0gc2VsZi5zaGFwZTsKCQkJCShuID0gMikuaWYgewoJCQkJCShtIDw9IDIpLmlmIHsKCQkJCQkJdHJ1ZQoJCQkJCX0gewoJCQkJCQlsZXQgeiA9IHNlbGZbMl1bMV0gLSBzZWxmWzFdWzFdOwoJCQkJCQkzLnRvKG0pLmFsbFNhdGlzZnkgeyA6aSB8CgkJCQkJCQlzZWxmW2ldWzFdIC0gc2VsZltpIC0gMV1bMV0gPSB6CgkJCQkJCX0KCQkJCQl9CgkJCQl9IHsKCQkJCQlzZWxmLmVycm9yKCdpc1JlZ3VsYXJseVNhbXBsZWQ6IG5vdCB0d28gY29sdW1uIG1hdHJpeCcpCgkJCQl9CgkJCX0gewoJCQkJc2VsZi5lcnJvcignaXNSZWd1bGFybHlTYW1wbGVkOiBub3QgdmVjdG9yIG9yIHR3by1jb2x1bW4gbWF0cml4JykKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return true;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isMatrix_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            let __SplVar4 = _assertIsOfSize_2(_shape_1(_self), 2n);
            let _m = _at_2(__SplVar4, 1n);
            let _n = _at_2(__SplVar4, 2n);
            return _if_3(
              _equalsSign_2(_n, 2n),
              sl.annotateFunction(function () {
                /* Statements */
                return _if_3(
                  _lessThanSignEqualsSign_2(_m, 2n),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return true;
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    let _z = _hyphenMinus_2(
                      _at_2(_at_2(_self, 2n), 1n),
                      _at_2(_at_2(_self, 1n), 1n),
                    );
                    return _allSatisfy_2(
                      _to_2(3n, _m),
                      sl.annotateFunction(function (_i) {
                        /* Statements */
                        return _equalsSign_2(
                          _hyphenMinus_2(
                            _at_2(_at_2(_self, _i), 1n),
                            _at_2(_at_2(_self, _hyphenMinus_2(_i, 1n)), 1n),
                          ),
                          _z,
                        );
                      }, ["i"]),
                    );
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _error_2(
                  _self,
                  "isRegularlySampled: not two column matrix",
                );
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(
              _self,
              "isRegularlySampled: not vector or two-column matrix",
            );
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["minimumTimeIncrement"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ZlY3Rvci5pZiB7CgkJCTEKCQl9IHsKCQkJc2VsZi5pc01hdHJpeC5pZiB7CgkJCQlsZXQgW20sIG5dID0gc2VsZi5zaGFwZTsKCQkJCShuID0gMikuaWYgewoJCQkJCXNlbGYubWluaW11bURpZmZlcmVuY2VCeShmaXJzdC8xKQoJCQkJfSB7CgkJCQkJc2VsZi5lcnJvcignbWluaW11bVRpbWVJbmNyZW1lbnQ6IG5vdCB0d28tY29sdW1uIG1hdHJpeCcpCgkJCQl9CgkJCX0gewoJCQkJc2VsZi5lcnJvcignbWluaW11bVRpbWVJbmNyZW1lbnQ6IG5vdCB2ZWN0b3Igb3IgdHdvLWNvbHVtbiBtYXRyaXgnKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isMatrix_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            let __SplVar5 = _assertIsOfSize_2(_shape_1(_self), 2n);
            let _m = _at_2(__SplVar5, 1n);
            let _n = _at_2(__SplVar5, 2n);
            return _if_3(
              _equalsSign_2(_n, 2n),
              sl.annotateFunction(function () {
                /* Statements */
                return _minimumDifferenceBy_2(_self, _first_1);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _error_2(
                  _self,
                  "minimumTimeIncrement: not two-column matrix",
                );
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(
              _self,
              "minimumTimeIncrement: not vector or two-column matrix",
            );
          }, []),
        );
      }, []),
    );
  }, ["self"]),
]]);
