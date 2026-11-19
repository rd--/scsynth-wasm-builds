sl.addType(
  false,
  "LineSegment",
  "LineSegment",
  ["@Object", "@Equal"],
  ["u", "v"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "LineSegment",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "LineSegment",
);

sl.addMethodToExistingType(
  "LineSegment",
  "LineSegment",
  "arcLength",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _euclideanDistance_2(_u_1(_self), _v_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.u.euclideanDistance(self.v)\n\t}",
);

sl.addMethodToExistingType(
  "LineSegment",
  "LineSegment",
  "at",
  ["self", "index"],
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
  "{ :self :index |\n\t\tindex.caseOf([\n\t\t\t1 -> { self.u },\n\t\t\t2 -> { self.v }\n\t\t])\n\t}",
);

sl.addMethodToExistingType(
  "LineSegment",
  "LineSegment",
  "boundingBox",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _minMax_1(_vertexCoordinates_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.vertexCoordinates.minMax\n\t}",
);

sl.addMethodToExistingType(
  "LineSegment",
  "LineSegment",
  "centroid",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _midpoint_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.midpoint\n\t}",
);

sl.addMethodToExistingType(
  "LineSegment",
  "LineSegment",
  "dimension",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return 1n;
  }, ["self"]),
  "{ :self |\n\t\t1\n\t}",
);

sl.addMethodToExistingType(
  "LineSegment",
  "LineSegment",
  "distance",
  ["self", "aPoint"],
  sl.annotateFunction(function (_self, _aPoint) {
    /* Statements */
    return _pointLineDistance_2([_u_1(_self), _v_1(_self)], _aPoint);
  }, ["self", "aPoint"]),
  "{ :self :aPoint |\n\t\t[self.u, self.v].pointLineDistance(aPoint)\n\t}",
);

sl.addMethodToExistingType(
  "LineSegment",
  "LineSegment",
  "embeddingDimension",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_u_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.u.size\n\t}",
);

sl.addMethodToExistingType(
  "LineSegment",
  "LineSegment",
  "includes",
  ["self", "aPoint"],
  sl.annotateFunction(function (_self, _aPoint) {
    /* Statements */
    return _isVeryClose_2(_distance_2(_self, _aPoint), 0n);
  }, ["self", "aPoint"]),
  "{ :self :aPoint |\n\t\tself.distance(aPoint).isVeryClose(0)\n\t}",
);

sl.addMethodToExistingType(
  "LineSegment",
  "LineSegment",
  "midpoint",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _midpoint_1([_u_1(_self), _v_1(_self)]);
  }, ["self"]),
  "{ :self |\n\t\t[self.u, self.v].midpoint\n\t}",
);

sl.addMethodToExistingType(
  "LineSegment",
  "LineSegment",
  "project",
  ["self", "projection"],
  sl.annotateFunction(function (_self, _projection) {
    /* Statements */
    let _f_1 = _unaryBlock_1(_projection);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _LineSegment_2(_f_1(_u_1(_self)), _f_1(_v_1(_self)));
  }, ["self", "projection"]),
  "{ :self :projection |\n\t\tlet f/1 = projection.unaryBlock;\n\t\tLineSegment(\n\t\t\tf(self.u),\n\t\t\tf(self.v)\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "LineSegment",
  "LineSegment",
  "svgFragment",
  ["self", "options"],
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    return _svgFragment_2(_Line_1([_u_1(_self), _v_1(_self)]), _options);
  }, ["self", "options"]),
  "{ :self :options |\n\t\tLine([self.u, self.v]).svgFragment(options)\n\t}",
);

sl.addMethodToExistingType(
  "LineSegment",
  "LineSegment",
  "vertexCoordinates",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_u_1(_self), _v_1(_self)];
  }, ["self"]),
  "{ :self |\n\t\t[self.u, self.v]\n\t}",
);

sl.addMethodToExistingType(
  "LineSegment",
  "LineSegment",
  "vertexCount",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return 2n;
  }, ["self"]),
  "{ :self |\n\t\t2\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "LineSegment",
  "LineSegment",
  ["u", "v"],
  sl.annotateFunction(function (_u, _v) {
    /* Statements */
    return _initializeSlots_3(_newLineSegment_0(), _u, _v);
  }, ["u", "v"]),
  "{ :u :v |\n\t\tnewLineSegment().initializeSlots(u, v)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "LineSegment",
  "LineSegment",
  ["self"],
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
  "{ :self |\n\t\tself.atMatrixOrElementwise { :m |\n\t\t\tlet [a, b] = m;\n\t\t\tLineSegment(a, b)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "LineSegment",
  "connectLineSegments",
  ["self", "eq/2"],
  sl.annotateFunction(function (_self, _eq_2) {
    sl.splArityCheck(
      _eq_2,
      2,
      "Block definition: _self, _eq_2",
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
  "{ :self :eq/2 |\n\t\tlet answer = [];\n\t\t{\n\t\t\tself.isEmpty.not\n\t\t}.whileTrue {\n\t\t\tlet l = self[1];\n\t\t\tlet [p, q] = l;\n\t\t\tlet i = 1;\n\t\t\tself.removeAt!(1);\n\t\t\t{\n\t\t\t\ti <= self.size\n\t\t\t}.whileTrue {\n\t\t\t\tlet [a, b] = self[i];\n\t\t\t\tlet matched = true;\n\t\t\t\teq(p, a).if {\n\t\t\t\t\tl.addFirst!(b);\n\t\t\t\t\tp := b\n\t\t\t\t} {\n\t\t\t\t\teq(p, b).if {\n\t\t\t\t\t\tl.addFirst!(a);\n\t\t\t\t\t\tp := a\n\t\t\t\t\t} {\n\t\t\t\t\t\teq(q, a).if {\n\t\t\t\t\t\t\tl.addLast!(b);\n\t\t\t\t\t\t\tq := b\n\t\t\t\t\t\t} {\n\t\t\t\t\t\t\teq(q, b).if {\n\t\t\t\t\t\t\t\tl.addLast!(a);\n\t\t\t\t\t\t\t\tq := a\n\t\t\t\t\t\t\t} {\n\t\t\t\t\t\t\t\tmatched := false\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t}\n\t\t\t\t\t}\n\t\t\t\t};\n\t\t\t\tmatched.if {\n\t\t\t\t\tself.removeAt!(i);\n\t\t\t\t\ti := 1\n\t\t\t\t} {\n\t\t\t\t\ti := i + 1\n\t\t\t\t}\n\t\t\t};\n\t\t\tanswer.add!(l)\n\t\t};\n\t\tanswer\n\t}",
);
