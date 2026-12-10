_declareMethodList_3(["@Sequence"], "MergeSort", [[
  ["mergeFirstMiddleLastIntoBy"],
  ["self", "first", "middle", "last", "destination", "sortFunction/2"],
  "eyA6c2VsZiA6Zmlyc3QgOm1pZGRsZSA6bGFzdCA6ZGVzdGluYXRpb24gOnNvcnRGdW5jdGlvbi8yIHwKCQlsZXQgaTEgPSBmaXJzdDsKCQlsZXQgaTIgPSBtaWRkbGUgKyAxOwoJCWxldCB2YWwxID0gc2VsZltpMV07CgkJbGV0IHZhbDIgPSBzZWxmW2kyXTsKCQlsZXQgb3V0ID0gZmlyc3QgLSAxOwoJCXsKCQkJaTEgPD0gbWlkZGxlICYgewoJCQkJaTIgPD0gbGFzdAoJCQl9CgkJfS53aGlsZVRydWUgewoJCQlzb3J0RnVuY3Rpb24odmFsMSwgdmFsMikuaWYgewoJCQkJb3V0IDo9IG91dCArIDE7CgkJCQlpMSA6PSBpMSArIDE7CgkJCQlkZXN0aW5hdGlvbltvdXRdIDo9IHZhbDE7CgkJCQl2YWwxIDo9IHNlbGZbaTFdCgkJCX0gewoJCQkJb3V0IDo9IG91dCArIDE7CgkJCQlpMiA6PSBpMiArIDE7CgkJCQlkZXN0aW5hdGlvbltvdXRdIDo9IHZhbDI7CgkJCQl2YWwyIDo9IHNlbGYuYXRXcmFwKGkyKQoJCQl9CgkJfTsKCQkoaTEgPD0gbWlkZGxlKS5pZiB7CgkJCWRlc3RpbmF0aW9uLnJlcGxhY2VGcm9tVG9XaXRoU3RhcnRpbmdBdCEob3V0ICsgMSwgbGFzdCwgc2VsZiwgaTEpCgkJfSB7CgkJCWRlc3RpbmF0aW9uLnJlcGxhY2VGcm9tVG9XaXRoU3RhcnRpbmdBdCEob3V0ICsgMSwgbGFzdCwgc2VsZiwgaTIpCgkJfQoJfQ==",
  sl.annotateFunction(
    function (_self, _first, _middle, _last, _destination, _sortFunction_2) {
      sl.splArityCheck(
        _sortFunction_2,
        2,
        "Function definition: _self, _first, _middle, _last, _destination, _sortFunction_2",
      ); /* Statements */
      let _i1 = _first;
      let _i2 = _plusSign_2(_middle, 1n);
      let _val1 = _at_2(_self, _i1);
      let _val2 = _at_2(_self, _i2);
      let _out = _hyphenMinus_2(_first, 1n);
      _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _ampersand_2(
            _lessThanSignEqualsSign_2(_i1, _middle),
            sl.annotateFunction(function () {
              /* Statements */
              return _lessThanSignEqualsSign_2(_i2, _last);
            }, []),
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _sortFunction_2(_val1, _val2),
            sl.annotateFunction(function () {
              /* Statements */
              _out = _plusSign_2(_out, 1n);
              _i1 = _plusSign_2(_i1, 1n);
              _putInPlace_3(_destination, _out, _val1);
              return _val1 = _at_2(_self, _i1);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              _out = _plusSign_2(_out, 1n);
              _i2 = _plusSign_2(_i2, 1n);
              _putInPlace_3(_destination, _out, _val2);
              return _val2 = _atWrap_2(_self, _i2);
            }, []),
          );
        }, []),
      );
      return _if_3(
        _lessThanSignEqualsSign_2(_i1, _middle),
        sl.annotateFunction(function () {
          /* Statements */
          return _replaceFromToWithStartingAtInPlace_5(
            _destination,
            _plusSign_2(_out, 1n),
            _last,
            _self,
            _i1,
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _replaceFromToWithStartingAtInPlace_5(
            _destination,
            _plusSign_2(_out, 1n),
            _last,
            _self,
            _i2,
          );
        }, []),
      );
    },
    ["self", "first", "middle", "last", "destination", "sortFunction/2"],
  ),
], [
  ["mergeSort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3B5Lm1lcmdlU29ydCEKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _mergeSortInPlace_1(_copy_1(_self));
  }, ["self"]),
], [
  ["mergeSortInPlace"],
  ["self", "sortFunction/2"],
  "eyA6c2VsZiA6c29ydEZ1bmN0aW9uLzIgfAoJCXNlbGYubWVyZ2VTb3J0RnJvbVRvQnkoMSwgc2VsZi5zaXplLCBzb3J0RnVuY3Rpb24vMikKCX0=",
  sl.annotateFunction(function (_self, _sortFunction_2) {
    sl.splArityCheck(
      _sortFunction_2,
      2,
      "Function definition: _self, _sortFunction_2",
    ); /* Statements */
    return _mergeSortFromToBy_4(_self, 1n, _size_1(_self), _sortFunction_2);
  }, ["self", "sortFunction/2"]),
], [
  ["mergeSortInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tZXJnZVNvcnQhKGlzTGVzcy8yKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _mergeSortInPlace_2(_self, _isLess_2);
  }, ["self"]),
], [
  ["mergeSortFromToBy"],
  ["self", "startIndex", "stopIndex", "sortFunction/2"],
  "eyA6c2VsZiA6c3RhcnRJbmRleCA6c3RvcEluZGV4IDpzb3J0RnVuY3Rpb24vMiB8CgkJbGV0IHNpemUgPSBzZWxmLnNpemU7CgkJKAoJCQlzaXplIDw9IDEgfCB7CgkJCQlzdGFydEluZGV4ID0gc3RvcEluZGV4CgkJCX0KCQkpLmlmIHsKCQkJc2VsZgoJCX0gewoJCQkoMSA8PSBzdGFydEluZGV4KS5pZkZhbHNlIHsKCQkJCXNlbGYuZXJyb3JTdWJzY3JpcHRCb3VuZHMoc3RhcnRJbmRleCkKCQkJfTsKCQkJKHN0b3BJbmRleCA8PSBzaXplKS5pZkZhbHNlIHsKCQkJCXNlbGYuZXJyb3JTdWJzY3JpcHRCb3VuZHMoc3RvcEluZGV4KQoJCQl9OwoJCQkoc3RhcnRJbmRleCA8IHN0b3BJbmRleCkuaWZGYWxzZSB7CgkJCQlzZWxmLmVycm9yU3Vic2NyaXB0Qm91bmRzKHN0YXJ0SW5kZXgpCgkJCX07CgkJCXNlbGYuY29weS5tZXJnZVNvcnRGcm9tVG9JbnRvQnkoc3RhcnRJbmRleCwgc3RvcEluZGV4LCBzZWxmLCBzb3J0RnVuY3Rpb24vMik7CgkJCXNlbGYKCQl9Cgl9",
  sl.annotateFunction(
    function (_self, _startIndex, _stopIndex, _sortFunction_2) {
      sl.splArityCheck(
        _sortFunction_2,
        2,
        "Function definition: _self, _startIndex, _stopIndex, _sortFunction_2",
      ); /* Statements */
      let _size = _size_1(_self);
      return _if_3(
        _verticalLine_2(
          _lessThanSignEqualsSign_2(_size, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_startIndex, _stopIndex);
          }, []),
        ),
        sl.annotateFunction(function () {
          /* Statements */
          return _self;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          _ifFalse_2(
            _lessThanSignEqualsSign_2(1n, _startIndex),
            sl.annotateFunction(function () {
              /* Statements */
              return _errorSubscriptBounds_2(_self, _startIndex);
            }, []),
          );
          _ifFalse_2(
            _lessThanSignEqualsSign_2(_stopIndex, _size),
            sl.annotateFunction(function () {
              /* Statements */
              return _errorSubscriptBounds_2(_self, _stopIndex);
            }, []),
          );
          _ifFalse_2(
            _lessThanSign_2(_startIndex, _stopIndex),
            sl.annotateFunction(function () {
              /* Statements */
              return _errorSubscriptBounds_2(_self, _startIndex);
            }, []),
          );
          _mergeSortFromToIntoBy_5(
            _copy_1(_self),
            _startIndex,
            _stopIndex,
            _self,
            _sortFunction_2,
          );
          return _self;
        }, []),
      );
    },
    ["self", "startIndex", "stopIndex", "sortFunction/2"],
  ),
], [
  ["mergeSortFromToIntoBy"],
  ["self", "firstIndex", "lastIndex", "destination", "sortFunction/2"],
  "eyA6c2VsZiA6Zmlyc3RJbmRleCA6bGFzdEluZGV4IDpkZXN0aW5hdGlvbiA6c29ydEZ1bmN0aW9uLzIgfAoJCWxldCBuID0gbGFzdEluZGV4IC0gZmlyc3RJbmRleDsKCQkobiA8PSAxKS5pZiB7CgkJCShuID0gMCkuaWYgewoJCQkJc2VsZgoJCQl9IHsKCQkJCWxldCBmaXJzdE9iamVjdCA9IHNlbGZbZmlyc3RJbmRleF07CgkJCQlsZXQgbGFzdE9iamVjdCA9IHNlbGZbbGFzdEluZGV4XTsKCQkJCXNvcnRGdW5jdGlvbihmaXJzdE9iamVjdCwgbGFzdE9iamVjdCkuaWYgewoJCQkJCWRlc3RpbmF0aW9uW2xhc3RJbmRleF0gOj0gbGFzdE9iamVjdDsKCQkJCQlkZXN0aW5hdGlvbltmaXJzdEluZGV4XSA6PSBmaXJzdE9iamVjdAoJCQkJfSB7CgkJCQkJZGVzdGluYXRpb25bbGFzdEluZGV4XSA6PSBmaXJzdE9iamVjdDsKCQkJCQlkZXN0aW5hdGlvbltmaXJzdEluZGV4XSA6PSBsYXN0T2JqZWN0CgkJCQl9OwoJCQkJc2VsZgoJCQl9CgkJfSB7CgkJCW4gOj0gZmlyc3RJbmRleCArIGxhc3RJbmRleCAvLyAyOwoJCQlkZXN0aW5hdGlvbi5tZXJnZVNvcnRGcm9tVG9JbnRvQnkoZmlyc3RJbmRleCwgbiwgc2VsZiwgc29ydEZ1bmN0aW9uLzIpOwoJCQlkZXN0aW5hdGlvbi5tZXJnZVNvcnRGcm9tVG9JbnRvQnkobiArIDEsIGxhc3RJbmRleCwgc2VsZiwgc29ydEZ1bmN0aW9uLzIpOwoJCQlzZWxmLm1lcmdlRmlyc3RNaWRkbGVMYXN0SW50b0J5KGZpcnN0SW5kZXgsIG4sIGxhc3RJbmRleCwgZGVzdGluYXRpb24sIHNvcnRGdW5jdGlvbi8yKQoJCX0KCX0=",
  sl.annotateFunction(
    function (_self, _firstIndex, _lastIndex, _destination, _sortFunction_2) {
      sl.splArityCheck(
        _sortFunction_2,
        2,
        "Function definition: _self, _firstIndex, _lastIndex, _destination, _sortFunction_2",
      ); /* Statements */
      let _n = _hyphenMinus_2(_lastIndex, _firstIndex);
      return _if_3(
        _lessThanSignEqualsSign_2(_n, 1n),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _equalsSign_2(_n, 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return _self;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              let _firstObject = _at_2(_self, _firstIndex);
              let _lastObject = _at_2(_self, _lastIndex);
              _if_3(
                _sortFunction_2(_firstObject, _lastObject),
                sl.annotateFunction(function () {
                  /* Statements */
                  _putInPlace_3(_destination, _lastIndex, _lastObject);
                  return _putInPlace_3(_destination, _firstIndex, _firstObject);
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  _putInPlace_3(_destination, _lastIndex, _firstObject);
                  return _putInPlace_3(_destination, _firstIndex, _lastObject);
                }, []),
              );
              return _self;
            }, []),
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          _n = _solidusSolidus_2(_plusSign_2(_firstIndex, _lastIndex), 2n);
          _mergeSortFromToIntoBy_5(
            _destination,
            _firstIndex,
            _n,
            _self,
            _sortFunction_2,
          );
          _mergeSortFromToIntoBy_5(
            _destination,
            _plusSign_2(_n, 1n),
            _lastIndex,
            _self,
            _sortFunction_2,
          );
          return _mergeFirstMiddleLastIntoBy_6(
            _self,
            _firstIndex,
            _n,
            _lastIndex,
            _destination,
            _sortFunction_2,
          );
        }, []),
      );
    },
    ["self", "firstIndex", "lastIndex", "destination", "sortFunction/2"],
  ),
], [
  ["mergeSortWithIndices"],
  ["self", "sortFunction/2"],
  "eyA6c2VsZiA6c29ydEZ1bmN0aW9uLzIgfAoJCXNlbGYuaWZFbXB0eSB7CgkJCVtdCgkJfSB7CgkJCXNlbGYud2l0aEluZGV4Q29sbGVjdCB7IDplYWNoIDppbmRleCB8CgkJCQllYWNoIC0+IGluZGV4CgkJCX0ubWVyZ2VTb3J0ISB7IDpwIDpxIHwKCQkJCXNvcnRGdW5jdGlvbihwLmtleSwgcS5rZXkpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _sortFunction_2) {
    sl.splArityCheck(
      _sortFunction_2,
      2,
      "Function definition: _self, _sortFunction_2",
    ); /* Statements */
    return _ifEmpty_3(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return [];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _mergeSortInPlace_2(
          _withIndexCollect_2(
            _self,
            sl.annotateFunction(function (_each, _index) {
              /* Statements */
              return _hyphenMinusGreaterThanSign_2(_each, _index);
            }, ["each", "index"]),
          ),
          sl.annotateFunction(function (_p, _q) {
            /* Statements */
            return _sortFunction_2(_key_1(_p), _key_1(_q));
          }, ["p", "q"]),
        );
      }, []),
    );
  }, ["self", "sortFunction/2"]),
], [
  ["mergeSortWithIndices"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tZXJnZVNvcnRXaXRoSW5kaWNlcyhpc0xlc3MvMikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _mergeSortWithIndices_2(_self, _isLess_2);
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "MergeSort", [[
  ["mergeSortMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3J0VHJhY2luZ1N0YXRlKAoJCQltZXJnZVNvcnRXaXRoTW9uaXRvci8yCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sortTracingState_2(_self, _mergeSortWithMonitor_2);
  }, ["self"]),
], [
  ["mergeSortWithMonitor"],
  ["self", "left", "right", "monitorFunction/1"],
  "eyA6c2VsZiA6bGVmdCA6cmlnaHQgOm1vbml0b3JGdW5jdGlvbi8xIHwKCQkobGVmdCA8IHJpZ2h0KS5pZlRydWUgewoJCQlsZXQgbWlkZGxlID0gKGxlZnQgKyByaWdodCkgLy8gMjsKCQkJbGV0IGkgPSBsZWZ0OwoJCQlsZXQgZW5kSSA9IG1pZGRsZTsKCQkJbGV0IGogPSBtaWRkbGUgKyAxOwoJCQltZXJnZVNvcnRXaXRoTW9uaXRvcihzZWxmLCBsZWZ0LCBtaWRkbGUsIG1vbml0b3JGdW5jdGlvbi8xKTsKCQkJbWVyZ2VTb3J0V2l0aE1vbml0b3Ioc2VsZiwgbWlkZGxlICsgMSwgcmlnaHQsIG1vbml0b3JGdW5jdGlvbi8xKTsKCQkJeyBpIDw9IGVuZEkgJiB7IGogPD0gcmlnaHQgfSB9LndoaWxlVHJ1ZSB7CgkJCQkoc2VsZltpXSA8IHNlbGZbal0pLmlmIHsKCQkJCQlpIDo9IGkgKyAxCgkJCQl9IHsKCQkJCQlsZXQgeCA9IHNlbGZbal07CgkJCQkJKGogLSAxKS5kb3duVG9EbyhpKSB7IDprIHwKCQkJCQkJc2VsZltrICsgMV0gOj0gc2VsZltrXQoJCQkJCX07CgkJCQkJc2VsZltpXSA6PSB4OwoJCQkJCW1vbml0b3JGdW5jdGlvbihzZWxmKTsKCQkJCQlpIDo9IGkgKyAxOwoJCQkJCWVuZEkgOj0gZW5kSSArIDE7CgkJCQkJaiA6PSBqICsgMQoJCQkJfQoJCQl9CgkJfTsKCQlzZWxmCgl9",
  sl.annotateFunction(function (_self, _left, _right, _monitorFunction_1) {
    sl.splArityCheck(
      _monitorFunction_1,
      1,
      "Function definition: _self, _left, _right, _monitorFunction_1",
    ); /* Statements */
    _ifTrue_2(
      _lessThanSign_2(_left, _right),
      sl.annotateFunction(function () {
        /* Statements */
        let _middle = _solidusSolidus_2(_plusSign_2(_left, _right), 2n);
        let _i = _left;
        let _endI = _middle;
        let _j = _plusSign_2(_middle, 1n);
        _mergeSortWithMonitor_4(_self, _left, _middle, _monitorFunction_1);
        _mergeSortWithMonitor_4(
          _self,
          _plusSign_2(_middle, 1n),
          _right,
          _monitorFunction_1,
        );
        return _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _lessThanSignEqualsSign_2(_i, _endI),
              sl.annotateFunction(function () {
                /* Statements */
                return _lessThanSignEqualsSign_2(_j, _right);
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _lessThanSign_2(_at_2(_self, _i), _at_2(_self, _j)),
              sl.annotateFunction(function () {
                /* Statements */
                return _i = _plusSign_2(_i, 1n);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                let _x = _at_2(_self, _j);
                _downToDo_3(
                  _hyphenMinus_2(_j, 1n),
                  _i,
                  sl.annotateFunction(function (_k) {
                    /* Statements */
                    return _putInPlace_3(
                      _self,
                      _plusSign_2(_k, 1n),
                      _at_2(_self, _k),
                    );
                  }, ["k"]),
                );
                _putInPlace_3(_self, _i, _x);
                _monitorFunction_1(_self);
                _i = _plusSign_2(_i, 1n);
                _endI = _plusSign_2(_endI, 1n);
                return _j = _plusSign_2(_j, 1n);
              }, []),
            );
          }, []),
        );
      }, []),
    );
    return _self;
  }, ["self", "left", "right", "monitorFunction/1"]),
], [
  ["mergeSortWithMonitor"],
  ["self", "monitorFunction/1"],
  "eyA6c2VsZiA6bW9uaXRvckZ1bmN0aW9uLzEgfAoJCW1lcmdlU29ydFdpdGhNb25pdG9yKHNlbGYsIDEsIHNlbGYuc2l6ZSwgbW9uaXRvckZ1bmN0aW9uLzEpCgl9",
  sl.annotateFunction(function (_self, _monitorFunction_1) {
    sl.splArityCheck(
      _monitorFunction_1,
      1,
      "Function definition: _self, _monitorFunction_1",
    ); /* Statements */
    return _mergeSortWithMonitor_4(
      _self,
      1n,
      _size_1(_self),
      _monitorFunction_1,
    );
  }, ["self", "monitorFunction/1"]),
]]);
