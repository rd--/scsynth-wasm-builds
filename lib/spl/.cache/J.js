sl.extendTypeOrTraitWithMethod(
  "@Object",
  "J",
  "bubble",
  ["self", "depth", "levels"],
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
  "{ :self :depth :levels |\n\t\t(levels <= 1).if {\n\t\t\t[self]\n\t\t} {\n\t\t\t[self.bubble(depth, levels - 1)]\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Object",
  "J",
  "unbubble",
  ["self", "depth", "levels"],
  sl.annotateFunction(function (_self, _depth, _levels) {
    /* Statements */
    return _self;
  }, ["self", "depth", "levels"]),
  "{ :self :depth :levels |\n\t\tself\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "J",
  "maxSizeAtDepth",
  ["self", "depth"],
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
  "{ :self :depth |\n\t\tlet maxSize = 0;\n\t\t(depth = 1).if {\n\t\t\tself.size\n\t\t} {\n\t\t\tself.do { :each |\n\t\t\t\tlet size = (each.isCollection).if {\n\t\t\t\t\teach.maxSizeAtDepth(depth - 1)\n\t\t\t\t} {\n\t\t\t\t\t1\n\t\t\t\t};\n\t\t\t\t(size > maxSize).ifTrue {\n\t\t\t\t\tmaxSize := size\n\t\t\t\t}\n\t\t\t};\n\t\t\tmaxSize\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "J",
  "bubble",
  ["self", "depth", "levels"],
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
  "{ :self :depth :levels |\n\t\t(depth <= 0).if {\n\t\t\t(levels <= 1).if {\n\t\t\t\t[self]\n\t\t\t} {\n\t\t\t\t[self.bubble(depth, levels - 1)]\n\t\t\t}\n\t\t} {\n\t\t\tself.collect { :each |\n\t\t\t\teach.bubble(depth - 1, levels)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "J",
  "shapeIndices",
  ["self"],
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
  "{ :self |\n\t\tself.collect { :each |\n\t\t\t1.to(each)\n\t\t}.tuples\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "J",
  "shapeIndicesDo",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    return _tuplesDo_2(
      _collect_2(
        _self,
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _to_2(1n, _each);
        }, ["each"]),
      ),
      _aBlock_1,
    );
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\tself.collect { :each |\n\t\t\t1.to(each)\n\t\t}.tuplesDo(aBlock/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "J",
  "slice",
  ["self", "cuts"],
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
  "{ :self :cuts |\n\t\t(cuts.size = 0).if {\n\t\t\tself.copy\n\t\t} {\n\t\t\tlet firstCut = cuts.first;\n\t\t\tlet answer = firstCut.ifNil {\n\t\t\t\tself.copy\n\t\t\t} {\n\t\t\t\tself.atAll(firstCut.nest)\n\t\t\t};\n\t\t\t(cuts.size = 1).if {\n\t\t\t\tanswer.unbubble(0, 1)\n\t\t\t} {\n\t\t\t\tcuts := cuts.allButFirst;\n\t\t\t\tanswer.collect { :each |\n\t\t\t\t\teach.isCollection.if {\n\t\t\t\t\t\teach.slice(cuts)\n\t\t\t\t\t} {\n\t\t\t\t\t\teach\n\t\t\t\t\t}\n\t\t\t\t}.unbubble(0, 1)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "J",
  "unbubble",
  ["self", "depth", "levels"],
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
  "{ :self :depth :levels |\n\t\t(depth <= 0).if {\n\t\t\t(self.size > 1).if {\n\t\t\t\tself\n\t\t\t} {\n\t\t\t\t(levels <= 1).if {\n\t\t\t\t\tself.first\n\t\t\t\t} {\n\t\t\t\t\tself.first.unbubble(depth, levels - 1)\n\t\t\t\t}\n\t\t\t}\n\t\t} {\n\t\t\tself.collect { :each |\n\t\t\t\teach.unbubble(depth - 1, 1)\n\t\t\t}\n\t\t}\n\t}",
);
