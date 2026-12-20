/*  Requires: Graph LibraryItem  */

_declareType_6("CrystalStructure", false, "CrystalStructure", ["@Object"], [
  "name",
  "description",
  "vertexCount",
  "edges",
  "vertexLabels",
  "vertexCoordinates",
], "String");
_declareMethodList_3(["CrystalStructure"], "CrystalStructure", [[
  ["Graph", "crystalStructureToGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IEdyYXBoKAoJCQlzZWxmLnZlcnRleExpc3QsCgkJCXNlbGYuZWRnZXMKCQkpOwoJCWFuc3dlci52ZXJ0ZXhMYWJlbHMgOj0gc2VsZi52ZXJ0ZXhMYWJlbHM7CgkJYW5zd2VyLnZlcnRleENvb3JkaW5hdGVzIDo9IHNlbGYudmVydGV4Q29vcmRpbmF0ZXM7CgkJYW5zd2VyCgl9",
  function (_self) {
    let _answer = _Graph_2(_vertexList_1(_self), _edges_1(_self));
    _vertexLabelsMutateInPlace_2(_answer, _vertexLabels_1(_self));
    _vertexCoordinatesMutateInPlace_2(_answer, _vertexCoordinates_1(_self));
    return _answer;
  },
], [
  ["PerspectiveDrawing"],
  ["self", "projection"],
  "eyA6c2VsZiA6cHJvamVjdGlvbiB8CgkJc2VsZi5HcmFwaC5QZXJzcGVjdGl2ZURyYXdpbmcocHJvamVjdGlvbikKCX0=",
  function (_self, _projection) {
    return _PerspectiveDrawing_2(_Graph_1(_self), _projection);
  },
], [
  ["PerspectiveDrawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5HcmFwaC5QZXJzcGVjdGl2ZURyYXdpbmcKCX0=",
  function (_self) {
    return _PerspectiveDrawing_1(_Graph_1(_self));
  },
], [
  ["atoms"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhMYWJlbHMud2l0aENvbGxlY3QoCgkJCXNlbGYudmVydGV4Q29vcmRpbmF0ZXMKCQkpIHsgOmxhYmVsIDpjb29yZGluYXRlcyB8CgkJCVtsYWJlbCwgY29vcmRpbmF0ZXNdCgkJfQoJfQ==",
  function (_self) {
    return _withCollect_3(
      _vertexLabels_1(_self),
      _vertexCoordinates_1(_self),
      function (_label, _coordinates) {
        return [_label, _coordinates];
      },
    );
  },
], [
  ["bonds"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lZGdlcwoJfQ==",
  function (_self) {
    return _edges_1(_self);
  },
], [
  ["vertexList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWzEgLi4gc2VsZi52ZXJ0ZXhDb3VudF0KCX0=",
  function (_self) {
    return _listRange_2(1n, _vertexCount_1(_self));
  },
]]);
_declareMethodList_3(["Record"], "CrystalStructure", [[
  ["CrystalStructure", "recordToCrystalStructure"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkQ3J5c3RhbFN0cnVjdHVyZSgKCQkJc2VsZlsnbmFtZSddLAoJCQlzZWxmWydkZXNjcmlwdGlvbiddLAoJCQlzZWxmWyd2ZXJ0ZXhMYWJlbHMnXS5zaXplLAoJCQlJbnRlZ2VyKHNlbGZbJ2VkZ2VzJ10pICsgMUwsCgkJCXNlbGZbJ3ZlcnRleExhYmVscyddLAoJCQlzZWxmWyd2ZXJ0ZXhDb29yZGluYXRlcyddCgkJKQoJfQ==",
  function (_self) {
    return _uncheckedCrystalStructure_6(
      _at_2(_self, "name"),
      _at_2(_self, "description"),
      _size_1(_at_2(_self, "vertexLabels")),
      _plusSign_2(_Integer_1(_at_2(_self, "edges")), 1n),
      _at_2(_self, "vertexLabels"),
      _at_2(_self, "vertexCoordinates"),
    );
  },
]]);
_declareMethodList_3(["System"], "CrystalStructure", [[
  ["leitnerCrystalStructureCatalogue"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oCgkJCSdMZWl0bmVyQ3J5c3RhbFN0cnVjdHVyZUNhdGFsb2d1ZScKCQkpCgl9",
  function (_self) {
    return _requireLibraryItem_2(_self, "LeitnerCrystalStructureCatalogue");
  },
]]);
_addLibraryItem_2(
  _system,
  _recordToLibraryItem_1(
    _Record_1([
      ["name", "LeitnerCrystalStructureCatalogue"],
      ["category", "Chemistry/Crystallography"],
      [
        "url",
        "https://rohandrape.net/sw/hsc3-data/data/chemistry/json/cls.json",
      ],
      ["mimeType", "application/json"],
      ["parser", function (_libraryItem) {
        return _collect_2(_libraryItem, _CrystalStructure_1);
      }],
    ]),
  ),
);
