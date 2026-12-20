_declareMethodList_3(["@Object"], "J", [[
  ["bubble"],
  ["self", "depth", "levels"],
  "eyA6c2VsZiA6ZGVwdGggOmxldmVscyB8CgkJKGxldmVscyA8PSAxTCkuaWYgewoJCQlbc2VsZl0KCQl9IHsKCQkJW3NlbGYuYnViYmxlKGRlcHRoLCBsZXZlbHMgLSAxTCldCgkJfQoJfQ==",
  function (_self, _depth, _levels) {
    return _if_3(_lessThanSignEqualsSign_2(_levels, 1n), function () {
      return [_self];
    }, function () {
      return [_bubble_3(_self, _depth, _hyphenMinus_2(_levels, 1n))];
    });
  },
], [
  ["unbubble"],
  ["self", "depth", "levels"],
  "eyA6c2VsZiA6ZGVwdGggOmxldmVscyB8CgkJc2VsZgoJfQ==",
  function (_self, _depth, _levels) {
    return _self;
  },
]]);
_declareMethodList_3(["@Collection"], "J", [[
  ["maxSizeAtDepth"],
  ["self", "depth"],
  "eyA6c2VsZiA6ZGVwdGggfAoJCWxldCBtYXhTaXplID0gMEw7CgkJKGRlcHRoID0gMUwpLmlmIHsKCQkJc2VsZi5zaXplCgkJfSB7CgkJCXNlbGYuZG8geyA6ZWFjaCB8CgkJCQlsZXQgc2l6ZSA9IChlYWNoLmlzQ29sbGVjdGlvbikuaWYgewoJCQkJCWVhY2gubWF4U2l6ZUF0RGVwdGgoZGVwdGggLSAxTCkKCQkJCX0gewoJCQkJCTFMCgkJCQl9OwoJCQkJKHNpemUgPiBtYXhTaXplKS5pZlRydWUgewoJCQkJCW1heFNpemUgOj0gc2l6ZQoJCQkJfQoJCQl9OwoJCQltYXhTaXplCgkJfQoJfQ==",
  function (_self, _depth) {
    let _maxSize = 0n;
    return _if_3(_equalsSign_2(_depth, 1n), function () {
      return _size_1(_self);
    }, function () {
      _do_2(_self, function (_each) {
        let _size = _if_3(_isCollection_1(_each), function () {
          return _maxSizeAtDepth_2(_each, _hyphenMinus_2(_depth, 1n));
        }, function () {
          return 1n;
        });
        return _ifTrue_2(_greaterThanSign_2(_size, _maxSize), function () {
          return _maxSize = _size;
        });
      });
      return _maxSize;
    });
  },
]]);
_declareMethodList_3(["List"], "J", [[
  ["bubble"],
  ["self", "depth", "levels"],
  "eyA6c2VsZiA6ZGVwdGggOmxldmVscyB8CgkJKGRlcHRoIDw9IDBMKS5pZiB7CgkJCShsZXZlbHMgPD0gMUwpLmlmIHsKCQkJCVtzZWxmXQoJCQl9IHsKCQkJCVtzZWxmLmJ1YmJsZShkZXB0aCwgbGV2ZWxzIC0gMUwpXQoJCQl9CgkJfSB7CgkJCXNlbGYuY29sbGVjdCB7IDplYWNoIHwKCQkJCWVhY2guYnViYmxlKGRlcHRoIC0gMUwsIGxldmVscykKCQkJfQoJCX0KCX0=",
  function (_self, _depth, _levels) {
    return _if_3(_lessThanSignEqualsSign_2(_depth, 0n), function () {
      return _if_3(_lessThanSignEqualsSign_2(_levels, 1n), function () {
        return [_self];
      }, function () {
        return [_bubble_3(_self, _depth, _hyphenMinus_2(_levels, 1n))];
      });
    }, function () {
      return _collect_2(_self, function (_each) {
        return _bubble_3(_each, _hyphenMinus_2(_depth, 1n), _levels);
      });
    });
  },
], [
  ["shapeIndices"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0IHsgOmVhY2ggfAoJCQkxTC50byhlYWNoKQoJCX0udHVwbGVzCgl9",
  function (_self) {
    return _tuples_1(_collect_2(_self, function (_each) {
      return _to_2(1n, _each);
    }));
  },
], [
  ["shapeIndicesDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuY29sbGVjdCB7IDplYWNoIHwKCQkJMUwudG8oZWFjaCkKCQl9LnR1cGxlc0RvKGFGdW5jdGlvbi8xKQoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _tuplesDo_2(
      _collect_2(_self, function (_each) {
        return _to_2(1n, _each);
      }),
      _aFunction_1,
    );
  },
], [
  ["slice"],
  ["self", "cuts"],
  "eyA6c2VsZiA6Y3V0cyB8CgkJKGN1dHMuc2l6ZSA9IDBMKS5pZiB7CgkJCXNlbGYuY29weQoJCX0gewoJCQlsZXQgZmlyc3RDdXQgPSBjdXRzLmZpcnN0OwoJCQlsZXQgYW5zd2VyID0gZmlyc3RDdXQuaWZOaWwgewoJCQkJc2VsZi5jb3B5CgkJCX0gewoJCQkJc2VsZi5hdEFsbChmaXJzdEN1dC5uZXN0KQoJCQl9OwoJCQkoY3V0cy5zaXplID0gMUwpLmlmIHsKCQkJCWFuc3dlci51bmJ1YmJsZSgwTCwgMUwpCgkJCX0gewoJCQkJY3V0cyA6PSBjdXRzLmFsbEJ1dEZpcnN0OwoJCQkJYW5zd2VyLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQkJZWFjaC5pc0NvbGxlY3Rpb24uaWYgewoJCQkJCQllYWNoLnNsaWNlKGN1dHMpCgkJCQkJfSB7CgkJCQkJCWVhY2gKCQkJCQl9CgkJCQl9LnVuYnViYmxlKDBMLCAxTCkKCQkJfQoJCX0KCX0=",
  function (_self, _cuts) {
    return _if_3(_equalsSign_2(_size_1(_cuts), 0n), function () {
      return _copy_1(_self);
    }, function () {
      let _firstCut = _first_1(_cuts);
      let _answer = _ifNil_3(_firstCut, function () {
        return _copy_1(_self);
      }, function () {
        return _atAll_2(_self, _nest_1(_firstCut));
      });
      return _if_3(_equalsSign_2(_size_1(_cuts), 1n), function () {
        return _unbubble_3(_answer, 0n, 1n);
      }, function () {
        _cuts = _allButFirst_1(_cuts);
        return _unbubble_3(
          _collect_2(_answer, function (_each) {
            return _if_3(_isCollection_1(_each), function () {
              return _slice_2(_each, _cuts);
            }, function () {
              return _each;
            });
          }),
          0n,
          1n,
        );
      });
    });
  },
], [
  ["unbubble"],
  ["self", "depth", "levels"],
  "eyA6c2VsZiA6ZGVwdGggOmxldmVscyB8CgkJKGRlcHRoIDw9IDBMKS5pZiB7CgkJCShzZWxmLnNpemUgPiAxTCkuaWYgewoJCQkJc2VsZgoJCQl9IHsKCQkJCShsZXZlbHMgPD0gMUwpLmlmIHsKCQkJCQlzZWxmLmZpcnN0CgkJCQl9IHsKCQkJCQlzZWxmLmZpcnN0LnVuYnViYmxlKGRlcHRoLCBsZXZlbHMgLSAxTCkKCQkJCX0KCQkJfQoJCX0gewoJCQlzZWxmLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQllYWNoLnVuYnViYmxlKGRlcHRoIC0gMUwsIDFMKQoJCQl9CgkJfQoJfQ==",
  function (_self, _depth, _levels) {
    return _if_3(_lessThanSignEqualsSign_2(_depth, 0n), function () {
      return _if_3(_greaterThanSign_2(_size_1(_self), 1n), function () {
        return _self;
      }, function () {
        return _if_3(_lessThanSignEqualsSign_2(_levels, 1n), function () {
          return _first_1(_self);
        }, function () {
          return _unbubble_3(
            _first_1(_self),
            _depth,
            _hyphenMinus_2(_levels, 1n),
          );
        });
      });
    }, function () {
      return _collect_2(_self, function (_each) {
        return _unbubble_3(_each, _hyphenMinus_2(_depth, 1n), 1n);
      });
    });
  },
]]);
