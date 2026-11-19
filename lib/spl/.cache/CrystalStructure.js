/*  Requires: Graph LibraryItem  */

sl.addType(
  false,
  "CrystalStructure",
  "CrystalStructure",
  ["@Object"],
  [
    "name",
    "description",
    "vertexCount",
    "edges",
    "vertexLabels",
    "vertexCoordinates",
  ],
);

sl.copyTraitMethodsToType(
  "@Object",
  "CrystalStructure",
);

sl.addMethodToExistingType(
  "CrystalStructure",
  "CrystalStructure",
  "Graph",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _Graph_2(_vertexList_1(_self), _edges_1(_self));
    _vertexLabelsMutateInPlace_2(_answer, _vertexLabels_1(_self));
    _vertexCoordinatesMutateInPlace_2(_answer, _vertexCoordinates_1(_self));
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = Graph(\n\t\t\tself.vertexList,\n\t\t\tself.edges\n\t\t);\n\t\tanswer.vertexLabels := self.vertexLabels;\n\t\tanswer.vertexCoordinates := self.vertexCoordinates;\n\t\tanswer\n\t}",
);

sl.addMethodToExistingType(
  "CrystalStructure",
  "CrystalStructure",
  "crystalStructureToGraph",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _Graph_2(_vertexList_1(_self), _edges_1(_self));
    _vertexLabelsMutateInPlace_2(_answer, _vertexLabels_1(_self));
    _vertexCoordinatesMutateInPlace_2(_answer, _vertexCoordinates_1(_self));
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = Graph(\n\t\t\tself.vertexList,\n\t\t\tself.edges\n\t\t);\n\t\tanswer.vertexLabels := self.vertexLabels;\n\t\tanswer.vertexCoordinates := self.vertexCoordinates;\n\t\tanswer\n\t}",
);

sl.addMethodToExistingType(
  "CrystalStructure",
  "CrystalStructure",
  "PerspectiveDrawing",
  ["self", "projection"],
  sl.annotateFunction(function (_self, _projection) {
    /* Statements */
    return _PerspectiveDrawing_2(_Graph_1(_self), _projection);
  }, ["self", "projection"]),
  "{ :self :projection |\n\t\tself.Graph.PerspectiveDrawing(projection)\n\t}",
);

sl.addMethodToExistingType(
  "CrystalStructure",
  "CrystalStructure",
  "PerspectiveDrawing",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _PerspectiveDrawing_1(_Graph_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.Graph.PerspectiveDrawing\n\t}",
);

sl.addMethodToExistingType(
  "CrystalStructure",
  "CrystalStructure",
  "atoms",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _withCollect_3(
      _vertexLabels_1(_self),
      _vertexCoordinates_1(_self),
      sl.annotateFunction(function (_label, _coordinates) {
        /* Statements */
        return [_label, _coordinates];
      }, ["label", "coordinates"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.vertexLabels.withCollect(\n\t\t\tself.vertexCoordinates\n\t\t) { :label :coordinates |\n\t\t\t[label, coordinates]\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "CrystalStructure",
  "CrystalStructure",
  "bonds",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _edges_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.edges\n\t}",
);

sl.addMethodToExistingType(
  "CrystalStructure",
  "CrystalStructure",
  "vertexList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _listRange_2(1n, _vertexCount_1(_self));
  }, ["self"]),
  "{ :self |\n\t\t[1 .. self.vertexCount]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Record",
  "CrystalStructure",
  "asCrystalStructure",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeSlots_7(
      _newCrystalStructure_0(),
      _at_2(_self, "name"),
      _at_2(_self, "description"),
      _size_1(_at_2(_self, "vertexLabels")),
      _collect_2(
        _at_2(_self, "edges"),
        sl.annotateFunction(function (_edge) {
          /* Statements */
          return _collect_2(
            _edge,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _plusSign_2(_each, 1n);
            }, ["each"]),
          );
        }, ["edge"]),
      ),
      _at_2(_self, "vertexLabels"),
      _at_2(_self, "vertexCoordinates"),
    );
  }, ["self"]),
  "{ :self |\n\t\tnewCrystalStructure().initializeSlots(\n\t\t\tself['name'],\n\t\t\tself['description'],\n\t\t\tself['vertexLabels'].size,\n\t\t\tself['edges'].collect { :edge |\n\t\t\t\tedge.collect { :each |\n\t\t\t\t\teach + 1\n\t\t\t\t}\n\t\t\t},\n\t\t\tself['vertexLabels'],\n\t\t\tself['vertexCoordinates']\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "System",
  "CrystalStructure",
  "leitnerCrystalStructureCatalogue",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "LeitnerCrystalStructureCatalogue");
  }, ["self"]),
  "{ :self |\n\t\tself.requireLibraryItem(\n\t\t\t'LeitnerCrystalStructureCatalogue'\n\t\t)\n\t}",
);

_addLibraryItem_2(
  _system,
  _asLibraryItem_1(
    _Record_1([
      ["name", "LeitnerCrystalStructureCatalogue"],
      ["category", "Chemistry/Crystallography"],
      [
        "url",
        "https://rohandrape.net/sw/hsc3-data/data/chemistry/json/cls.json",
      ],
      ["mimeType", "application/json"],
      [
        "parser",
        sl.annotateFunction(function (_libraryItem) {
          /* Statements */
          return _collect_2(_libraryItem, _asCrystalStructure_1);
        }, ["libraryItem"]),
      ],
    ]),
  ),
);
