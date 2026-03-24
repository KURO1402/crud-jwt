import { Component, OnInit } from '@angular/core';
import { ProductoService, Producto } from '../../core/services/producto.service';
import { CategoriaService, Categoria } from '../../core/services/categoria.service';
import { ErrorService } from '../../core/services/error.service';
import { AuthService } from '../../core/services/auth.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './productos.component.html',
})
export class ProductosComponent implements OnInit {

  productos: Producto[] = [];
  productosFiltrados: Producto[] = [];
  categorias: Categoria[] = [];
  errores: any[] = [];

  busqueda: string = '';

  mostrarModal = false;
  mostrarErroresModal = false;
  esEdicion = false;

  productoForm: any = {
    id: null,
    nombre: '',
    precio: null,
    stock: null,
    id_categoria: null
  };

  errorForm: string = '';

  constructor(
    private productoService: ProductoService,
    private categoriaService: CategoriaService,
    private errorService: ErrorService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.cargarProductos();
    this.cargarCategorias();
  }

  cargarProductos() {
    this.productoService.getAll().subscribe(data => {
      this.productos = data;
      this.productosFiltrados = data;
    });
  }

  cargarCategorias() {
    this.categoriaService.getAll().subscribe({
      next: (data) => this.categorias = data
    });
  }

  cargarErrores() {
    this.errorService.obtenerErrores().subscribe({
      next: (data) => this.errores = data
    });
  }

  filtrar() {
    const texto = this.busqueda.toLowerCase();
    this.productosFiltrados = this.productos.filter(p =>
      p.nombre.toLowerCase().includes(texto)
    );
  }

  abrirModalNuevo() {
    this.esEdicion = false;
    this.errorForm = '';
    this.productoForm = {
      id: null,
      nombre: '',
      precio: null,
      stock: null,
      id_categoria: null
    };
    this.mostrarModal = true;
  }

  abrirModalEditar(p: Producto) {
    this.esEdicion = true;
    this.errorForm = '';
    this.productoForm = {
      ...p,
      id_categoria: p.id_categoria ?? p.categoria?.id
    };
    this.mostrarModal = true;
  }

  cerrarModal() {
    this.mostrarModal = false;
  }

  abrirModalErrores() {
    this.cargarErrores();
    this.mostrarErroresModal = true;
  }

  cerrarModalErrores() {
    this.mostrarErroresModal = false;
  }

  validar(): boolean {
    if (!this.productoForm.nombre || this.productoForm.nombre.trim().length < 3) {
      this.errorForm = 'El nombre debe tener al menos 3 caracteres';
      return false;
    }

    if (this.productoForm.precio == null || this.productoForm.precio <= 0) {
      this.errorForm = 'El precio debe ser mayor a 0';
      return false;
    }

    if (this.productoForm.stock == null || this.productoForm.stock < 0) {
      this.errorForm = 'El stock no puede ser negativo';
      return false;
    }

    if (!this.productoForm.id_categoria) {
      this.errorForm = 'Debe seleccionar una categoría';
      return false;
    }

    this.errorForm = '';
    return true;
  }

  guardar() {
    if (!this.validar()) return;

    if (this.esEdicion) {
      this.productoService.update(this.productoForm.id, this.productoForm)
        .subscribe(() => {
          this.cargarProductos();
          this.cerrarModal();
        });
    } else {
      this.productoService.create(this.productoForm)
        .subscribe(() => {
          this.cargarProductos();
          this.cerrarModal();
        });
    }
  }

  eliminar(id: number) {
    if (confirm('¿Está seguro de eliminar este producto?')) {
      this.productoService.delete(id).subscribe(() => {
        this.cargarProductos();
      });
    }
  }

  probarError() {
    this.errorService.forzarError().subscribe();
  }

  logout() {
    this.authService.logout();
  }
}