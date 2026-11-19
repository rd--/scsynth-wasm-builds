sl.addType(
  false,
  "UndirectedEdge",
  "UndirectedEdge",
  ["@Object", "@Store", "@Equal", "@Compare", "@At", "@Indices"],
  ["vertexList"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "UndirectedEdge",
);

sl.copyTraitMethodsToType(
  "@Store",
  "UndirectedEdge",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "UndirectedEdge",
);

sl.copyTraitMethodsToType(
  "@Compare",
  "UndirectedEdge",
);

sl.copyTraitMethodsToType(
  "@At",
  "UndirectedEdge",
);

sl.copyTraitMethodsToType(
  "@Indices",
  "UndirectedEdge",
);

sl.addMethodToExistingType(
  "UndirectedEdge",
  "UndirectedEdge",
  "DirectedEdge",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_vertexList_1(_self), 2n);
    let _i = _at_2(__SplVar1, 1n);
    let _j = _at_2(__SplVar1, 2n);
    return _DirectedEdge_2(_i, _j);
  }, ["self"]),
  "{ :self |\n\t\tlet [i, j] = self.vertexList;\n\t\tDirectedEdge(i, j)\n\t}",
);

sl.addMethodToExistingType(
  "UndirectedEdge",
  "UndirectedEdge",
  "undirectedEdgeToDirectedEdge",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_vertexList_1(_self), 2n);
    let _i = _at_2(__SplVar1, 1n);
    let _j = _at_2(__SplVar1, 2n);
    return _DirectedEdge_2(_i, _j);
  }, ["self"]),
  "{ :self |\n\t\tlet [i, j] = self.vertexList;\n\t\tDirectedEdge(i, j)\n\t}",
);

sl.addMethodToExistingType(
  "UndirectedEdge",
  "UndirectedEdge",
  "List",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _vertexList_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.vertexList\n\t}",
);

sl.addMethodToExistingType(
  "UndirectedEdge",
  "UndirectedEdge",
  "undirectedEdgeToList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _vertexList_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.vertexList\n\t}",
);

sl.addMethodToExistingType(
  "UndirectedEdge",
  "UndirectedEdge",
  "UndirectedEdge",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "UndirectedEdge",
  "UndirectedEdge",
  "Edge",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "UndirectedEdge",
  "UndirectedEdge",
  "identity",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.addMethodToExistingType(
  "UndirectedEdge",
  "UndirectedEdge",
  "at",
  ["self", "index"],
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    return _at_2(_vertexList_1(_self), _index);
  }, ["self", "index"]),
  "{ :self :index |\n\t\tself.vertexList.at(index)\n\t}",
);

sl.addMethodToExistingType(
  "UndirectedEdge",
  "UndirectedEdge",
  "compare",
  ["self", "anEdge"],
  sl.annotateFunction(function (_self, _anEdge) {
    /* Statements */
    return _compareOn_3(_self, _anEdge, _vertexList_1);
  }, ["self", "anEdge"]),
  "{ :self :anEdge |\n\t\tcompareOn(self, anEdge, vertexList/1)\n\t}",
);

sl.addMethodToExistingType(
  "UndirectedEdge",
  "UndirectedEdge",
  "forDot",
  ["self", "isMixed"],
  sl.annotateFunction(function (_self, _isMixed) {
    /* Statements */
    let __SplVar2 = _assertIsOfSize_2(_vertexList_1(_self), 2n);
    let _i = _at_2(__SplVar2, 1n);
    let _j = _at_2(__SplVar2, 2n);
    return _if_3(
      _isMixed,
      sl.annotateFunction(function () {
        /* Statements */
        return _format_2("% -> % [dir=none];", [_i, _j]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _format_2("% -- %;", [_i, _j]);
      }, []),
    );
  }, ["self", "isMixed"]),
  "{ :self :isMixed |\n\t\tlet [i, j] = self.vertexList;\n\t\tisMixed.if {\n\t\t\t'% -> % [dir=none];'.format([i, j])\n\t\t} {\n\t\t\t'% -- %;'.format([i, j])\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "UndirectedEdge",
  "UndirectedEdge",
  "hasCommonVertex",
  ["self", "anEdge"],
  sl.annotateFunction(function (_self, _anEdge) {
    /* Statements */
    let __SplVar3 = _assertIsOfSize_2(_vertexList_1(_anEdge), 2n);
    let _i = _at_2(__SplVar3, 1n);
    let _j = _at_2(__SplVar3, 2n);
    return _verticalLine_2(
      _includes_2(_vertexList_1(_self), _i),
      sl.annotateFunction(function () {
        /* Statements */
        return _includes_2(_vertexList_1(_self), _j);
      }, []),
    );
  }, ["self", "anEdge"]),
  "{ :self :anEdge |\n\t\tlet [i, j] = anEdge.vertexList;\n\t\tself.vertexList.includes(i) | {\n\t\t\tself.vertexList.includes(j)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "UndirectedEdge",
  "UndirectedEdge",
  "includes",
  ["self", "vertex"],
  sl.annotateFunction(function (_self, _vertex) {
    /* Statements */
    return _includes_2(_vertexList_1(_self), _vertex);
  }, ["self", "vertex"]),
  "{ :self :vertex |\n\t\tself.vertexList.includes(vertex)\n\t}",
);

sl.addMethodToExistingType(
  "UndirectedEdge",
  "UndirectedEdge",
  "indices",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return [1n, 2n];
  }, ["unused"]),
  "{ :unused |\n\t\t[1, 2]\n\t}",
);

sl.addMethodToExistingType(
  "UndirectedEdge",
  "UndirectedEdge",
  "isDirected",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return false;
  }, ["unused"]),
  "{ :unused |\n\t\tfalse\n\t}",
);

sl.addMethodToExistingType(
  "UndirectedEdge",
  "UndirectedEdge",
  "isEdge",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
  "{ :unused |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingType(
  "UndirectedEdge",
  "UndirectedEdge",
  "isSelfLoop",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar4 = _assertIsOfSize_2(_vertexList_1(_self), 2n);
    let _i = _at_2(__SplVar4, 1n);
    let _j = _at_2(__SplVar4, 2n);
    return _equalsSign_2(_i, _j);
  }, ["self"]),
  "{ :self |\n\t\tlet [i, j] = self.vertexList;\n\t\ti = j\n\t}",
);

sl.addMethodToExistingType(
  "UndirectedEdge",
  "UndirectedEdge",
  "isUndirected",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
  "{ :unused |\n\t\ttrue\n\t}",
);

sl.addMethodToExistingType(
  "UndirectedEdge",
  "UndirectedEdge",
  "matchesEdge",
  ["self", "edge"],
  sl.annotateFunction(function (_self, _edge) {
    /* Statements */
    return _equalsSign_2(_vertexList_1(_self), _sort_1(_vertexList_1(_edge)));
  }, ["self", "edge"]),
  "{ :self :edge |\n\t\tself.vertexList = edge.vertexList.sort\n\t}",
);

sl.addMethodToExistingType(
  "UndirectedEdge",
  "UndirectedEdge",
  "printString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar5 = _assertIsOfSize_2(_vertexList_1(_self), 2n);
    let _i = _at_2(__SplVar5, 1n);
    let _j = _at_2(__SplVar5, 2n);
    return _format_2("% --- %", [_i, _j]);
  }, ["self"]),
  "{ :self |\n\t\tlet [i, j] = self.vertexList;\n\t\t'% --- %'.format([i, j])\n\t}",
);

sl.addMethodToExistingType(
  "UndirectedEdge",
  "UndirectedEdge",
  "rename",
  ["self", "aDictionary"],
  sl.annotateFunction(function (_self, _aDictionary) {
    /* Statements */
    let __SplVar6 = _assertIsOfSize_2(_vertexList_1(_self), 2n);
    let _i = _at_2(__SplVar6, 1n);
    let _j = _at_2(__SplVar6, 2n);
    return _hyphenMinusHyphenMinusHyphenMinus_2(
      _at_2(_aDictionary, _i),
      _at_2(_aDictionary, _j),
    );
  }, ["self", "aDictionary"]),
  "{ :self :aDictionary |\n\t\tlet [i, j] = self.vertexList;\n\t\taDictionary[i] --- aDictionary[j]\n\t}",
);

sl.addMethodToExistingType(
  "UndirectedEdge",
  "UndirectedEdge",
  "size",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return 2n;
  }, ["unused"]),
  "{ :unused |\n\t\t2\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "UndirectedEdge",
  "Edge",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar7 = _assertIsOfSize_2(_self, 2n);
    let _i = _at_2(__SplVar7, 1n);
    let _j = _at_2(__SplVar7, 2n);
    return _UndirectedEdge_2(_i, _j);
  }, ["self"]),
  "{ :self |\n\t\tlet [i, j] = self;\n\t\tUndirectedEdge(i, j)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "UndirectedEdge",
  "UndirectedEdge",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _initializeSlots_2(
      _newUndirectedEdge_0(),
      _sortInPlace_1([_self, _anInteger]),
    );
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tnewUndirectedEdge().initializeSlots(\n\t\t\t[self, anInteger].sort!\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "UndirectedEdge",
  "UndirectedEdge",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _initializeSlots_2(
      _newUndirectedEdge_0(),
      _sortInPlace_1([_self, _anInteger]),
    );
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tnewUndirectedEdge().initializeSlots(\n\t\t\t[self, anInteger].sort!\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "UndirectedEdge",
  "hyphenMinusHyphenMinusHyphenMinus",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _initializeSlots_2(
      _newUndirectedEdge_0(),
      _sortInPlace_1([_self, _anInteger]),
    );
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tnewUndirectedEdge().initializeSlots(\n\t\t\t[self, anInteger].sort!\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "UndirectedEdge",
  "hyphenMinusHyphenMinusHyphenMinus",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _initializeSlots_2(
      _newUndirectedEdge_0(),
      _sortInPlace_1([_self, _anInteger]),
    );
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tnewUndirectedEdge().initializeSlots(\n\t\t\t[self, anInteger].sort!\n\t\t)\n\t}",
);
