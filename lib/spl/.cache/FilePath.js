_declareType_6("FilePath", false, "FilePath", ["@Object", "@Store", "@Equal"], [
  "pathString",
], null);
_declareMethodList_3(["FilePath"], "FilePath", [[
  ["Url"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXRoU3RyaW5nLmZpbGVVcmwKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _fileUrl_1(_pathString_1(_self));
  }, ["self"]),
], [
  ["absolutePathString"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHBhdGggPSBzZWxmLnBhdGhTdHJpbmc7CgkJcGF0aC5wYXRoSXNBYnNvbHV0ZS5pZiB7CgkJCXBhdGgKCQl9IHsKCQkJc2VsZi5lcnJvcignYWJzb2x1dGVQYXRoU3RyaW5nJykKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _path = _pathString_1(_self);
    return _if_3(
      _pathIsAbsolute_1(_path),
      sl.annotateFunction(function () {
        /* Statements */
        return _path;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "absolutePathString");
      }, []),
    );
  }, ["self"]),
], [
  ["baseName"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXRoU3RyaW5nLnBhdGhCYXNlTmFtZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _pathBaseName_1(_pathString_1(_self));
  }, ["self"]),
], [
  ["directory"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXRoU3RyaW5nLnBhdGhEaXJlY3RvcnkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _pathDirectory_1(_pathString_1(_self));
  }, ["self"]),
], [
  ["directoryExists"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLmRpcmVjdG9yeUV4aXN0cyhzZWxmLnBhdGhTdHJpbmcpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _directoryExists_2(_system, _pathString_1(_self));
  }, ["self"]),
], [
  ["extension"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXRoU3RyaW5nLnBhdGhFeHRlbnNpb24KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _pathExtension_1(_pathString_1(_self));
  }, ["self"]),
], [
  ["fileExists"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLmZpbGVFeGlzdHMoc2VsZi5wYXRoU3RyaW5nKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _fileExists_2(_system, _pathString_1(_self));
  }, ["self"]),
], [
  ["fileInformation"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLmZpbGVJbmZvcm1hdGlvbihzZWxmLnBhdGhTdHJpbmcpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _fileInformation_2(_system, _pathString_1(_self));
  }, ["self"]),
], [
  ["makeDirectory"],
  ["self", "recursive", "mode"],
  "eyA6c2VsZiA6cmVjdXJzaXZlIDptb2RlIHwKCQlzeXN0ZW0ubWFrZURpcmVjdG9yeShzZWxmLnBhdGhTdHJpbmcsIHJlY3Vyc2l2ZSwgbW9kZSkKCX0=",
  sl.annotateFunction(function (_self, _recursive, _mode) {
    /* Statements */
    return _makeDirectory_4(_system, _pathString_1(_self), _recursive, _mode);
  }, ["self", "recursive", "mode"]),
], [
  ["modificationTime"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLm1vZGlmaWNhdGlvblRpbWUoc2VsZi5wYXRoU3RyaW5nKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _modificationTime_2(_system, _pathString_1(_self));
  }, ["self"]),
], [
  ["readBinaryFile"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLnJlYWRCaW5hcnlGaWxlKHNlbGYucGF0aFN0cmluZykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _readBinaryFile_2(_system, _pathString_1(_self));
  }, ["self"]),
], [
  ["readDirectoryFileNames"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLnJlYWREaXJlY3RvcnlGaWxlTmFtZXMoc2VsZi5wYXRoU3RyaW5nKS5jb2xsZWN0KEZpbGVQYXRoLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(
      _readDirectoryFileNames_2(_system, _pathString_1(_self)),
      _FilePath_1,
    );
  }, ["self"]),
], [
  ["readTextFile"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLnJlYWRUZXh0RmlsZShzZWxmLnBhdGhTdHJpbmcpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _readTextFile_2(_system, _pathString_1(_self));
  }, ["self"]),
], [
  ["removeDirectory"],
  ["self", "recursive"],
  "eyA6c2VsZiA6cmVjdXJzaXZlIHwKCQlzeXN0ZW0ucmVtb3ZlRGlyZWN0b3J5KHNlbGYucGF0aFN0cmluZywgcmVjdXJzaXZlKQoJfQ==",
  sl.annotateFunction(function (_self, _recursive) {
    /* Statements */
    return _removeDirectory_3(_system, _pathString_1(_self), _recursive);
  }, ["self", "recursive"]),
], [
  ["removeFile"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLnJlbW92ZUZpbGUoc2VsZi5wYXRoU3RyaW5nKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _removeFile_2(_system, _pathString_1(_self));
  }, ["self"]),
], [
  ["replaceExtension"],
  ["self", "existing", "replacement"],
  "eyA6c2VsZiA6ZXhpc3RpbmcgOnJlcGxhY2VtZW50IHwKCQlGaWxlUGF0aCgKCQkJc2VsZi5wYXRoU3RyaW5nLnN0cmluZ1JlcGxhY2UoCgkJCQlleGlzdGluZyAtPiByZXBsYWNlbWVudAoJCQkpCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _existing, _replacement) {
    /* Statements */
    return _FilePath_1(
      _stringReplace_2(
        _pathString_1(_self),
        _hyphenMinusGreaterThanSign_2(_existing, _replacement),
      ),
    );
  }, ["self", "existing", "replacement"]),
], [
  ["stem"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXRoU3RyaW5nLnBhdGhTdGVtCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _pathStem_1(_pathString_1(_self));
  }, ["self"]),
], [
  ["writeBinaryFile"],
  ["self", "data"],
  "eyA6c2VsZiA6ZGF0YSB8CgkJc3lzdGVtLndyaXRlQmluYXJ5RmlsZShzZWxmLnBhdGhTdHJpbmcsIGRhdGEpCgl9",
  sl.annotateFunction(function (_self, _data) {
    /* Statements */
    return _writeBinaryFile_3(_system, _pathString_1(_self), _data);
  }, ["self", "data"]),
], [
  ["writeTextFile"],
  ["self", "data"],
  "eyA6c2VsZiA6ZGF0YSB8CgkJc3lzdGVtLndyaXRlVGV4dEZpbGUoc2VsZi5wYXRoU3RyaW5nLCBkYXRhKQoJfQ==",
  sl.annotateFunction(function (_self, _data) {
    /* Statements */
    return _writeTextFile_3(_system, _pathString_1(_self), _data);
  }, ["self", "data"]),
]]);
_declareMethodList_3(["List"], "FilePath", [[
  ["readTextFileList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLnJlYWRUZXh0RmlsZUxpc3QoCgkJCXNlbGYuY29sbGVjdChhYnNvbHV0ZVBhdGhTdHJpbmcvMSkKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _readTextFileList_2(
      _system,
      _collect_2(_self, _absolutePathString_1),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "FilePath", [[
  ["FilePath"],
  ["self"],
  "eyA6c2VsZiB8CgkJbmV3RmlsZVBhdGgoKS5pbml0aWFsaXplU2xvdHMoc2VsZikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeSlots_2(_newFilePath_0(), _self);
  }, ["self"]),
], [
  ["pathBaseName"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2MucGF0aEJhc2VOYW1lKF9zZWxmKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.pathBaseName(_self);
  }, ["self"]),
], [
  ["pathDirectory"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2MucGF0aERpcmVjdG9yeShfc2VsZik7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.pathDirectory(_self);
  }, ["self"]),
], [
  ["pathExtension"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2MucGF0aEV4dGVuc2lvbihfc2VsZik7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.pathExtension(_self);
  }, ["self"]),
], [
  ["pathIsAbsolute"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2MucGF0aElzQWJzb2x1dGUoX3NlbGYpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.pathIsAbsolute(_self);
  }, ["self"]),
], [
  ["pathNormalize"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2MucGF0aE5vcm1hbGl6ZShfc2VsZik7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.pathNormalize(_self);
  }, ["self"]),
], [
  ["pathStem"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2MucGF0aFN0ZW0oX3NlbGYpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.pathStem(_self);
  }, ["self"]),
], [
  ["splFilePath"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmlsZVBhdGgoc3lzdGVtLnNwbEZpbGVOYW1lKHNlbGYpKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _FilePath_1(_splFileName_2(_system, _self));
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "FilePath", [[
  ["pathJoin"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2MucGF0aEpvaW4oX3NlbGYpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.pathJoin(_self);
  }, ["self"]),
]]);
