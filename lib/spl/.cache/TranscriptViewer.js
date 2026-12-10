_declareType_6(
  "TranscriptViewer",
  false,
  "TranscriptViewer",
  ["@Object", "@View", "@SmallKansan"],
  ["textEditor", "entryCount"],
  null,
);
_declareMethodList_3(["TranscriptViewer"], "TranscriptViewer", [[
  ["initializeInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50ZXh0RWRpdG9yID0gbmlsOwoJCXNlbGYuZW50cnlDb3VudCA6PSAwOwoJCXNlbGYKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _equalsSign_2(_textEditor_1(_self), null);
    _entryCountMutateInPlace_2(_self, 0n);
    return _self;
  }, ["self"]),
], [
  ["openIn"],
  ["self", "smallKansas", "event"],
  "eyA6c2VsZiA6c21hbGxLYW5zYXMgOmV2ZW50IHwKCQlzZWxmLnRleHRFZGl0b3IgOj0gc21hbGxLYW5zYXMuVGV4dEVkaXRvcignJywgJ3RleHQvcGxhaW4nLCAnJyk7CgkJc21hbGxLYW5zYXMuYWRkRnJhbWVXaXRoQW5pbWF0b3Ioc2VsZiwgZXZlbnQsIDEpIHsKCQkJc2VsZi51cGRhdGUKCQl9Cgl9",
  sl.annotateFunction(function (_self, _smallKansas, _event) {
    /* Statements */
    _textEditorMutateInPlace_2(
      _self,
      _TextEditor_4(_smallKansas, "", "text/plain", ""),
    );
    return _addFrameWithAnimator_5(
      _smallKansas,
      _self,
      _event,
      1n,
      sl.annotateFunction(function () {
        /* Statements */
        return _update_1(_self);
      }, []),
    );
  }, ["self", "smallKansas", "event"]),
], [
  ["outerElement"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50ZXh0RWRpdG9yLm91dGVyRWxlbWVudAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _outerElement_1(_textEditor_1(_self));
  }, ["self"]),
], [
  ["update"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuZW50cnlDb3VudCAhPSBzeXN0ZW0udHJhbnNjcmlwdC5lbnRyaWVzLnNpemUpLmlmVHJ1ZSB7CgkJCXNlbGYuZW50cnlDb3VudCA6PSBzeXN0ZW0udHJhbnNjcmlwdC5lbnRyaWVzLnNpemU7CgkJCXNlbGYudGV4dEVkaXRvci5zZXRFZGl0b3JUZXh0KAoJCQkJc3lzdGVtLnRyYW5zY3JpcHQuY29sbGF0ZUVudHJpZXMudW5saW5lcwoJCQkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ifTrue_2(
      _exclamationMarkEqualsSign_2(
        _entryCount_1(_self),
        _size_1(_entries_1(_transcript_1(_system))),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        _entryCountMutateInPlace_2(
          _self,
          _size_1(_entries_1(_transcript_1(_system))),
        );
        return _setEditorText_2(
          _textEditor_1(_self),
          _unlines_1(_collateEntries_1(_transcript_1(_system))),
        );
      }, []),
    );
  }, ["self"]),
]]);
