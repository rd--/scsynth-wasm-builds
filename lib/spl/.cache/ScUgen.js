_declareType_6("ScUgen", true, "ScUgen", ["@Object"], [], null);
_declareMethodList_3(["ScUgen"], "ScUgen", [[
  ["displayName"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmRpc3BsYXlOYW1lKCk7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.displayName();
  }, ["self"]),
], [
  ["id"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmlkPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.id;
  }, ["self"]),
], [
  ["inputList"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmlucHV0QXJyYXk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.inputArray;
  }, ["self"]),
], [
  ["localControl"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmxvY2FsQ29udHJvbD4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.localControl;
  }, ["self"]),
], [
  ["multipleRootGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLm11bHRpcGxlUm9vdEdyYXBoPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.multipleRootGraph;
  }, ["self"]),
], [
  ["name"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLm5hbWU+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.name;
  }, ["self"]),
], [
  ["numberOfChannels"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLm51bUNoYW5uZWxzPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.numChannels;
  }, ["self"]),
], [
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJyUoJSknLmZvcm1hdCgKCQkJWwoJCQkJc2VsZi5uYW1lLAoJCQkJc2VsZi5pbnB1dExpc3QuY29sbGVjdChwcmludFN0cmluZy8xKS5jb21tYVNlcGFyYXRlZAoJCQldCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _format_2("%(%)", [
      _name_1(_self),
      _commaSeparated_1(_collect_2(_inputList_1(_self), _printString_1)),
    ]);
  }, ["self"]),
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWyduYW1lJywgJ251bWJlck9mQ2hhbm5lbHMnLCAncmF0ZScsICdzcGVjaWFsSW5kZXgnLCAnaWQnLCAnaW5wdXRMaXN0JywgJ211bHRpcGxlUm9vdEdyYXBoJywgJ2xvY2FsQ29udHJvbCddCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [
      "name",
      "numberOfChannels",
      "rate",
      "specialIndex",
      "id",
      "inputList",
      "multipleRootGraph",
      "localControl",
    ];
  }, ["self"]),
], [
  ["rate"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnJhdGU+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.rate;
  }, ["self"]),
], [
  ["specialIndex"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnNwZWNpYWxJbmRleD4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.specialIndex;
  }, ["self"]),
]]);
