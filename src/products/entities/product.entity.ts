export class Product {
  constructor(
    public id: string,
    public nombre: string,
    public descripcion: string,
    public precio: number,
  ) {}
  //TODO: Update with
  updateWith({
    nombre,
    descripcion,
    precio,
  }: {
    nombre?: string;
    descripcion?: string;
    precio?: number;
  }) {
    this.nombre = nombre ?? this.nombre;
    this.descripcion = descripcion ?? this.descripcion;
    this.precio = precio ?? this.precio;
  }
  /**
   * 
   * /*
  updateWith({ nombre, descripcion, precio }: UpdateWithOptions) {
    this.nombre = nombre ?? this.nombre;
    this.descripcion = descripcion ?? this.descripcion;
    this.precio = precio ?? this.precio;
  }
 * interface UpdateWithOptions {
  nombre?: string;
  descripcion?: string;
  precio?: number;
  }
 */
}
