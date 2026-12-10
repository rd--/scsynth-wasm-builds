_declareMethodList_3(["@Object"], "J", [[
  ["bubble"],
  ["self", "depth", "levels"],
  "eyA6c2VsZiA6ZGVwdGggOmxldmVscyB8CgkJKGxldmVscyA8PSAxTCkuaWYgewoJCQlbc2VsZl0KCQl9IHsKCQkJW3NlbGYuYnViYmxlKGRlcHRoLCBsZXZlbHMgLSAxTCldCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _depth, _levels) {
    /* Statements */
    return _if_3(
      _lessThanSignEqualsSign_2(_levels, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return [_self];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return [_bubble_3(_self, _depth, _hyphenMinus_2(_levels, 1n))];
      }, []),
    );
  }, ["self", "depth", "levels"]),
], [
  ["unbubble"],
  ["self", "depth", "levels"],
  "eyA6c2VsZiA6ZGVwdGggOmxldmVscyB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self, _depth, _levels) {
    /* Statements */
    return _self;
  }, ["self", "depth", "levels"]),
]]);
_declareMethodList_3(["@Collection"], "J", [[
  ["maxSizeAtDepth"],
  ["self", "depth"],
  "eyA6c2VsZiA6ZGVwdGggfAoJCWxldCBtYXhTaXplID0gMEw7CgkJKGRlcHRoID0gMUwpLmlmIHsKCQkJc2VsZi5zaXplCgkJfSB7CgkJCXNlbGYuZG8geyA6ZWFjaCB8CgkJCQlsZXQgc2l6ZSA9IChlYWNoLmlzQ29sbGVjdGlvbikuaWYgewoJCQkJCWVhY2gubWF4U2l6ZUF0RGVwdGgoZGVwdGggLSAxTCkKCQkJCX0gewoJCQkJCTFMCgkJCQl9OwoJCQkJKHNpemUgPiBtYXhTaXplKS5pZlRydWUgewoJCQkJCW1heFNpemUgOj0gc2l6ZQoJCQkJfQoJCQl9OwoJCQltYXhTaXplCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _depth) {
    /* Statements */
    let _maxSize = 0n;
    return _if_3(
      _equalsSign_2(_depth, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _size_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _do_2(
          _self,
          sl.annotateFunction(function (_each) {
            /* Statements */
            let _size = _if_3(
              _isCollection_1(_each),
              sl.annotateFunction(function () {
                /* Statements */
                return _maxSizeAtDepth_2(_each, _hyphenMinus_2(_depth, 1n));
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return 1n;
              }, []),
            );
            return _ifTrue_2(
              _greaterThanSign_2(_size, _maxSize),
              sl.annotateFunction(function () {
                /* Statements */
                return _maxSize = _size;
              }, []),
            );
          }, ["each"]),
        );
        return _maxSize;
      }, []),
    );
  }, ["self", "depth"]),
]]);
_declareMethodList_3(["List"], "J", [[
  ["bubble"],
  ["self", "depth", "levels"],
  "eyA6c2VsZiA6ZGVwdGggOmxldmVscyB8CgkJKGRlcHRoIDw9IDBMKS5pZiB7CgkJCShsZXZlbHMgPD0gMUwpLmlmIHsKCQkJCVtzZWxmXQoJCQl9IHsKCQkJCVtzZWxmLmJ1YmJsZShkZXB0aCwgbGV2ZWxzIC0gMUwpXQoJCQl9CgkJfSB7CgkJCXNlbGYuY29sbGVjdCB7IDplYWNoIHwKCQkJCWVhY2guYnViYmxlKGRlcHRoIC0gMUwsIGxldmVscykKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _depth, _levels) {
    /* Statements */
    return _if_3(
      _lessThanSignEqualsSign_2(_depth, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSignEqualsSign_2(_levels, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return [_self];
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return [_bubble_3(_self, _depth, _hyphenMinus_2(_levels, 1n))];
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(
          _self,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _bubble_3(_each, _hyphenMinus_2(_depth, 1n), _levels);
          }, ["each"]),
        );
      }, []),
    );
  }, ["self", "depth", "levels"]),
], [
  ["shapeIndices"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0IHsgOmVhY2ggfAoJCQkxTC50byhlYWNoKQoJCX0udHVwbGVzCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _tuples_1(_collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _to_2(1n, _each);
      }, ["each"]),
    ));
  }, ["self"]),
], [
  ["shapeIndicesDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuY29sbGVjdCB7IDplYWNoIHwKCQkJMUwudG8oZWFjaCkKCQl9LnR1cGxlc0RvKGFGdW5jdGlvbi8xKQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _tuplesDo_2(
      _collect_2(
        _self,
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _to_2(1n, _each);
        }, ["each"]),
      ),
      _aFunction_1,
    );
  }, ["self", "aFunction/1"]),
], [
  ["slice"],
  ["self", "cuts"],
  "eyA6c2VsZiA6Y3V0cyB8CgkJKGN1dHMuc2l6ZSA9IDBMKS5pZiB7CgkJCXNlbGYuY29weQoJCX0gewoJCQlsZXQgZmlyc3RDdXQgPSBjdXRzLmZpcnN0OwoJCQlsZXQgYW5zd2VyID0gZmlyc3RDdXQuaWZOaWwgewoJCQkJc2VsZi5jb3B5CgkJCX0gewoJCQkJc2VsZi5hdEFsbChmaXJzdEN1dC5uZXN0KQoJCQl9OwoJCQkoY3V0cy5zaXplID0gMUwpLmlmIHsKCQkJCWFuc3dlci51bmJ1YmJsZSgwTCwgMUwpCgkJCX0gewoJCQkJY3V0cyA6PSBjdXRzLmFsbEJ1dEZpcnN0OwoJCQkJYW5zd2VyLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQkJZWFjaC5pc0NvbGxlY3Rpb24uaWYgewoJCQkJCQllYWNoLnNsaWNlKGN1dHMpCgkJCQkJfSB7CgkJCQkJCWVhY2gKCQkJCQl9CgkJCQl9LnVuYnViYmxlKDBMLCAxTCkKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _cuts) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_size_1(_cuts), 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _copy_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _firstCut = _first_1(_cuts);
        let _answer = _ifNil_3(
          _firstCut,
          sl.annotateFunction(function () {
            /* Statements */
            return _copy_1(_self);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _atAll_2(_self, _nest_1(_firstCut));
          }, []),
        );
        return _if_3(
          _equalsSign_2(_size_1(_cuts), 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _unbubble_3(_answer, 0n, 1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _cuts = _allButFirst_1(_cuts);
            return _unbubble_3(
              _collect_2(
                _answer,
                sl.annotateFunction(function (_each) {
                  /* Statements */
                  return _if_3(
                    _isCollection_1(_each),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _slice_2(_each, _cuts);
                    }, []),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _each;
                    }, []),
                  );
                }, ["each"]),
              ),
              0n,
              1n,
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "cuts"]),
], [
  ["unbubble"],
  ["self", "depth", "levels"],
  "eyA6c2VsZiA6ZGVwdGggOmxldmVscyB8CgkJKGRlcHRoIDw9IDBMKS5pZiB7CgkJCShzZWxmLnNpemUgPiAxTCkuaWYgewoJCQkJc2VsZgoJCQl9IHsKCQkJCShsZXZlbHMgPD0gMUwpLmlmIHsKCQkJCQlzZWxmLmZpcnN0CgkJCQl9IHsKCQkJCQlzZWxmLmZpcnN0LnVuYnViYmxlKGRlcHRoLCBsZXZlbHMgLSAxTCkKCQkJCX0KCQkJfQoJCX0gewoJCQlzZWxmLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQllYWNoLnVuYnViYmxlKGRlcHRoIC0gMUwsIDFMKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _depth, _levels) {
    /* Statements */
    return _if_3(
      _lessThanSignEqualsSign_2(_depth, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _greaterThanSign_2(_size_1(_self), 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _self;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _lessThanSignEqualsSign_2(_levels, 1n),
              sl.annotateFunction(function () {
                /* Statements */
                return _first_1(_self);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _unbubble_3(
                  _first_1(_self),
                  _depth,
                  _hyphenMinus_2(_levels, 1n),
                );
              }, []),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(
          _self,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _unbubble_3(_each, _hyphenMinus_2(_depth, 1n), 1n);
          }, ["each"]),
        );
      }, []),
    );
  }, ["self", "depth", "levels"]),
]]);
